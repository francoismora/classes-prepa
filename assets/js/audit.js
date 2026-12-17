#!/usr/bin/env node
/* audit.js — passe d'audit global sur un ensemble de chapitres transcrits.
 *
 * Usage (Node) :
 *     node docs/assets/js/audit.js [--racine DIR] [--json FICHIER] [--echantillon N] [--seed S]
 *                                  <dossier-ou-fichier.md> [...]
 *
 * Pour chaque chapitre (.md, hors index.md) trouvé (récursif si dossier) :
 *   1. validation mécanique (validation.js : structure, délimiteurs $, métadonnées,
 *      formules TeX via mathjax-full si résoluble) ;
 *   2. résidus de normalisation (normalize-math.js : blocs $$ mono-ligne, entités
 *      dans les blocs display, caractères bruts en inline — règle 10), localisés
 *      par diff ligne à ligne ;
 *   3. contrôles supplémentaires par expressions régulières (entités mal formées,
 *      doubles accolades, $$ non seul sur sa ligne, $ impair par paragraphe).
 *
 * Sortie : rapport agrégé par classe d'erreur (fichier:ligne), résumé par fichier,
 * et un échantillon aléatoire d'extraits (--echantillon N, --seed S pour reproductibilité).
 * --json écrit le rapport structuré dans un fichier.
 *
 * Lecture seule : n'écrit jamais dans les chapitres audités.
 * Utilisable hors navigateur : module.exports = { auditerFichier, auditer, diffLignes }.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var validation = require("./validation.js");
var normaliseur = require("./normalize-math.js");

/* ---------- utilitaires ---------- */

/* Diff LCS simple entre deux tableaux de lignes : retourne une liste
 * d'opérations { type: "supp"|"ajout", ligne: n° dans l'ancien/nouveau, texte }. */
function diffLignes(a, b) {
  var n = a.length, m = b.length;
  var dp = new Array(n + 1);
  for (var i = 0; i <= n; i++) { dp[i] = new Array(m + 1); dp[i][0] = 0; }
  for (var j = 0; j <= m; j++) { dp[0][j] = 0; }
  for (i = 1; i <= n; i++) {
    for (j = 1; j <= m; j++) {
      dp[i][j] = (a[i - 1] === b[j - 1]) ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  var ops = [];
  i = n; j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) { i--; j--; }
    else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      ops.push({ type: "ajout", ligne: j, texte: b[j - 1] }); j--;
    } else {
      ops.push({ type: "supp", ligne: i, texte: a[i - 1] }); i--;
    }
  }
  return ops.reverse();
}

/* Classe un avertissement du validateur en une classe d'erreur lisible. */
function classerAvertissement(message) {
  if (/non intra-mot/.test(message)) return "règle10: `_` brut en inline";
  if (/`\\` \+ ponctuation/.test(message)) return "règle10: `\\`+ponctuation brut en inline";
  if (/formule inline.*`\|`/.test(message)) return "règle10: `|` brut en inline";
  if (message.indexOf("`|` brut dans une formule inline") !== -1) return "règle10: `|` brut en inline";
  if (message.indexOf("`*` brut") !== -1) return "règle10: `*` brut en inline";
  if (/\$\$ mono-ligne/.test(message)) return "règle10: `|` dans un $$ mono-ligne (bloc HTML brut)";
  return "validateur: " + message;
}

/* Classe une plage de diff normalize selon le contenu des lignes changées. */
function classerDiff(ops) {
  var texte = ops.map(function (o) { return o.texte; }).join("\n");
  if (/^\s*\$\$/.test(texte) || /\$\$\s*$/.test(texte)) return "normalize: bloc $$ restructuré";
  if (/&#\d+;/.test(texte)) return "normalize: entité &#NN; décodée dans un $$";
  return "normalize: formule inline encodée (règle 10)";
}

/* ---------- audit d'un fichier ---------- */

function auditerFichier(fichier, racine) {
  var md = fs.readFileSync(fichier, "utf8");
  var findings = [];

  /* 1. validateur mécanique */
  var res = validation.validerChapitre(md, { racine: racine });
  if (res.info) {
    findings.push({ fichier: fichier, ligne: 0, classe: "info", message: res.info });
  }
  (res.erreurs || []).forEach(function (e) {
    findings.push({ fichier: fichier, ligne: e.ligne, classe: "ERREUR: " + e.message, message: e.message });
  });
  (res.avertissements || []).forEach(function (a) {
    findings.push({ fichier: fichier, ligne: a.ligne, classe: classerAvertissement(a.message), message: a.message });
  });

  /* 2. résidus de normalisation, localisés par diff */
  var norm = normaliseur.normaliser(md);
  if (norm.corrections > 0) {
    var ops = diffLignes(md.split(/\r?\n/), norm.texte.split(/\r?\n/));
    /* regroupe les opérations en plages contiguës (dans l'ancien fichier) */
    var plages = [];
    ops.forEach(function (o) {
      var dernier = plages[plages.length - 1];
      if (dernier && Math.abs(o.ligne - dernier.fin) <= 2) {
        dernier.fin = Math.max(dernier.fin, o.ligne);
        dernier.ops.push(o);
      } else {
        plages.push({ debut: o.ligne, fin: o.ligne, ops: [o] });
      }
    });
    plages.forEach(function (p) {
      var classe = classerDiff(p.ops);
      findings.push({
        fichier: fichier, ligne: p.debut, classe: classe,
        message: norm.corrections + " correction(s) normalize au total dans le fichier ; plage ~lignes " + p.debut + "-" + p.fin
      });
    });
  }

  /* 3. contrôles regex supplémentaires, ligne par ligne */
  var lignes = md.split(/\r?\n/);
  var dansFront = lignes[0] === "---";
  var frontFini = !dansFront;
  var dansDisplay = false;
  var paragraphe = [];
  function viderParagraphe(numLigne) {
    var texte = paragraphe.join("\n");
    var nbDollars = (texte.match(/\$/g) || []).length;
    if (nbDollars % 2 === 1) {
      findings.push({ fichier: fichier, ligne: numLigne, classe: "$ impair dans un paragraphe", message: nbDollars + " $ dans le paragraphe" });
    }
    paragraphe = [];
  }
  lignes.forEach(function (l, idx) {
    var n = idx + 1;
    if (dansFront) { if (l === "---") { dansFront = false; frontFini = true; } return; }
    if (/^\s*\$\$\s*$/.test(l)) { dansDisplay = !dansDisplay; return; }
    if (dansDisplay) return;
    if (/&#\d+[^;\d]/.test(l)) {
      findings.push({ fichier: fichier, ligne: n, classe: "entité &#NN mal formée (point-virgule manquant)", message: l.trim().slice(0, 120) });
    }
    if (/{{/.test(l)) {
      findings.push({ fichier: fichier, ligne: n, classe: "double accolade {{ (bloque Liquid)", message: l.trim().slice(0, 120) });
    }
    if (/\$\$/.test(l)) {
      findings.push({ fichier: fichier, ligne: n, classe: "$$ non seul sur sa ligne", message: l.trim().slice(0, 120) });
    }
    if (/^\s*$/.test(l)) { viderParagraphe(n); return; }
    paragraphe.push(l);
  });
  viderParagraphe(lignes.length + 1);

  return findings;
}

/* ---------- audit d'un ensemble ---------- */

function collecterFichiers(cibles) {
  var out = [];
  cibles.forEach(function (c) {
    var st = fs.statSync(c);
    if (st.isDirectory()) {
      fs.readdirSync(c).forEach(function (e) {
        out = out.concat(collecterFichiers([path.join(c, e)]));
      });
    } else if (/\.md$/.test(c) && path.basename(c) !== "index.md") {
      out.push(c);
    }
  });
  return out.sort();
}

function auditer(cibles, options) {
  options = options || {};
  var racine = options.racine || path.resolve(__dirname, "..", "..", "..");
  var fichiers = collecterFichiers(cibles);
  var tous = [];
  fichiers.forEach(function (f) {
    try { tous = tous.concat(auditerFichier(f, racine)); }
    catch (e) { tous.push({ fichier: f, ligne: 0, classe: "lecture impossible", message: e.message }); }
  });
  return { fichiers: fichiers, findings: tous };
}

/* ---------- rapport ---------- */

function respirer(seed) {
  /* PRNG déterministe (mulberry32) pour un échantillon reproductible */
  var s = seed >>> 0;
  return function () {
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rapport(rapportAudit, options) {
  options = options || {};
  var lignes = [];
  var findings = rapportAudit.findings;
  var parClasse = {};
  findings.forEach(function (f) {
    if (!parClasse[f.classe]) parClasse[f.classe] = [];
    parClasse[f.classe].push(f);
  });
  lignes.push("=== AUDIT : " + rapportAudit.fichiers.length + " fichier(s), " + findings.length + " finding(s) ===");
  Object.keys(parClasse).sort(function (a, b) {
    return parClasse[b].length - parClasse[a].length;
  }).forEach(function (classe) {
    var liste = parClasse[classe];
    lignes.push("");
    lignes.push("## " + classe + " — " + liste.length + " occurrence(s)");
    liste.slice(0, options.maxParClasse || 40).forEach(function (f) {
      lignes.push("  " + f.fichier + ":" + f.ligne);
    });
    if (liste.length > (options.maxParClasse || 40)) {
      lignes.push("  … et " + (liste.length - (options.maxParClasse || 40)) + " autre(s)");
    }
  });
  /* résumé par fichier */
  var parFichier = {};
  findings.forEach(function (f) {
    parFichier[f.fichier] = (parFichier[f.fichier] || 0) + 1;
  });
  lignes.push("");
  lignes.push("=== par fichier (top 30) ===");
  Object.keys(parFichier).sort(function (a, b) {
    return parFichier[b] - parFichier[a];
  }).slice(0, 30).forEach(function (f) {
    lignes.push("  " + parFichier[f] + "\t" + f);
  });
  /* échantillon d'extraits */
  if (options.echantillon && options.echantillon > 0) {
    var rnd = respirer(options.seed || 1);
    var copie = findings.slice();
    for (var i = copie.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = copie[i]; copie[i] = copie[j]; copie[j] = t;
    }
    lignes.push("");
    lignes.push("=== échantillon de " + Math.min(options.echantillon, copie.length) + " extrait(s) (seed " + (options.seed || 1) + ") ===");
    copie.slice(0, options.echantillon).forEach(function (f) {
      lignes.push("");
      lignes.push("--- " + f.fichier + ":" + f.ligne + " [" + f.classe + "]");
      try {
        var contenu = fs.readFileSync(f.fichier, "utf8").split(/\r?\n/);
        var a = Math.max(1, f.ligne - 2), b = Math.min(contenu.length, f.ligne + 2);
        for (var n = a; n <= b; n++) {
          lignes.push((n === f.ligne ? ">> " : "   ") + n + ": " + contenu[n - 1]);
        }
      } catch (e) { lignes.push("   (extrait illisible : " + e.message + ")"); }
    });
  }
  return lignes.join("\n");
}

/* ---------- CLI ---------- */

function main(argv) {
  var racine = path.resolve(__dirname, "..", "..", "..");
  var json = null, echantillon = 0, seed = 1;
  var cibles = [];
  for (var i = 0; i < argv.length; i++) {
    if (argv[i] === "--racine") racine = path.resolve(argv[++i]);
    else if (argv[i] === "--json") json = argv[++i];
    else if (argv[i] === "--echantillon") echantillon = parseInt(argv[++i], 10);
    else if (argv[i] === "--seed") seed = parseInt(argv[++i], 10);
    else cibles.push(argv[i]);
  }
  if (cibles.length === 0) {
    console.error("usage : node audit.js [--racine DIR] [--json F] [--echantillon N] [--seed S] <dossier|fichier.md> [...]");
    process.exit(2);
  }
  var res = auditer(cibles, { racine: racine });
  var texte = rapport(res, { echantillon: echantillon, seed: seed });
  console.log(texte);
  if (json) {
    fs.writeFileSync(json, JSON.stringify(res, null, 2), "utf8");
    console.log("rapport JSON écrit : " + json);
  }
  var nbErreurs = res.findings.filter(function (f) { return /^ERREUR/.test(f.classe); }).length;
  process.exit(nbErreurs > 0 ? 1 : 0);
}

if (require.main === module) { main(process.argv.slice(2)); }

module.exports = { auditerFichier: auditerFichier, auditer: auditer, diffLignes: diffLignes, rapport: rapport };
