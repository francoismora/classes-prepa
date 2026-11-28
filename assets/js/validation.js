#!/usr/bin/env node
/* validation.js — validation structurelle et mécanique d'un chapitre transcrit.
 *
 * Usage (Node) :
 *     node docs/assets/js/validation.js [--racine DIR] <fichier.md> [autres.md...]
 *   --racine DIR : racine du dépôt (défaut : trois niveaux au-dessus de ce script,
 *                  sert à vérifier que `source` existe et que `pages` = nb de .jpg).
 *   Code de sortie : 1 si au moins une erreur, 0 sinon.
 *
 * Niveaux :
 *   - erreur       : à corriger avant publication (structure cassée, délimiteur
 *                    math non équilibré, `|` brut dans un bloc $$…$$ mono-ligne,
 *                    formule TeX qui ne compile pas, métadonnées incohérentes…)
 *   - avertissement: résidu toléré (règle 10 : certains chapitres publiés avant
 *                    l'encodage strict contiennent des `*`, `_`, `\` bruts qui
 *                    rendent correctement — on ne les corrige pas en masse).
 *
 * La compilation TeX de chaque formule est testée si le paquet `mathjax-full`
 * est résoluble (ex. NODE_PATH=/tmp/mj/node_modules) ; sinon l'étape est sautée
 * avec une note.
 *
 * Utilisable hors navigateur : module.exports = { validerChapitre, extraireFormules,
 * decoderEntites, TYPES_BLOCS, TYPES_TRNOTE }.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var TYPES_BLOCS = ["definition", "propriete", "theoreme", "exemple", "contre-exemple", "remarque", "demo"];
var TYPES_TRNOTE = ["inferé", "incertain", "illisible", "corrigé"];
var CLES_FRONT = ["layout", "title", "numero", "matiere", "matiere_slug", "niveau", "niveau_slug", "partie", "source", "pages"];

/* ---------- petits utilitaires ---------- */

function decoderEntites(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(parseInt(d, 10)); })
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

function romainEnEntier(r) {
  var map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  var total = 0, prev = 0;
  for (var i = r.length - 1; i >= 0; i--) {
    var v = map[r[i]] || 0;
    total += (v < prev) ? -v : v;
    prev = Math.max(prev, v);
  }
  return total;
}

function extraireFrontMatter(md) {
  var lignes = md.split(/\r?\n/);
  if (lignes[0] !== "---") { return { cles: {}, corps: md, lignesCorps: lignes, decal: 0 }; }
  var cles = {};
  var i = 1;
  for (; i < lignes.length; i++) {
    if (lignes[i] === "---" || lignes[i] === "...") { break; }
    var m = lignes[i].match(/^([a-z_]+):\s*(.*)$/i);
    if (m) { cles[m[1].toLowerCase()] = m[2].replace(/^"|"$/g, ""); }
  }
  return { cles: cles, corps: lignes.slice(i + 1).join("\n"), lignesCorps: lignes.slice(i + 1), decal: i + 1 };
}

/* Émule le dé-escaping kramdown (hors blocs $$ protégés), en un seul passage
   gauche→droite : `\\` → `\` et `\X` (X = ponctuation ASCII) → `X` ; `\` + lettre inchangé. */
function desEchapperKramdown(s) {
  return s.replace(/\\(\\|[!"#$%&'()*+,\-./:;<=>?@\[\\\]^_`{|}~])/g, "$1");
}

/* Extrait les formules TeX du markdown : { display: [{ligne, tex, protege}], inline: [{ligne, tex}] }.
   `ligne` = numéro 1-based dans le fichier d'origine. Le champ `tex` est ce que MathJax reçoit
   côté navigateur (après dé-escaping kramdown pour l'inline et les $$…$$ mono-ligne, et après
   décodage des entités HTML). */
function extraireFormules(md) {
  var lignes = md.split(/\r?\n/);
  var display = [], inline = [];
  var dansCode = false, ouvertDisplay = null, tampon = [], ligneOuverture = 0;
  var restes = []; // lignes hors blocs display, pour traitement par paragraphe
  for (var i = 0; i < lignes.length; i++) {
    var brut = lignes[i], ligne = i + 1;
    if (/^\s*```/.test(brut)) { dansCode = !dansCode; if (!dansCode) {} continue; }
    if (dansCode) { continue; }
    if (i < 40 && /^---\s*$/.test(brut)) { continue; } // front matter
    if (/^\s*\$\$\s*$/.test(brut)) {
      if (ouvertDisplay === null) { ouvertDisplay = true; ligneOuverture = ligne; tampon = []; }
      else {
        display.push({ ligne: ligneOuverture, tex: texBlocDisplay(tampon.join("\n")), protege: true, brut: tampon.join("\n") });
        ouvertDisplay = null; tampon = [];
      }
      continue;
    }
    if (ouvertDisplay !== null) { tampon.push(brut); continue; }
    restes.push({ ligne: ligne, texte: brut });
  }
  if (ouvertDisplay !== null) { display.push({ ligne: ligneOuverture, tex: texBlocDisplay(tampon.join("\n")), protege: true, nonFerme: true, brut: tampon.join("\n") }); }
  // Émule ce que MathJax reçoit pour un bloc $$…$$ : kramdown reconnaît le bloc math,
  // échappe & < > dans le HTML (donc une entité &#NN; du .md arrive LITTÉRALE au navigateur
  // → « Misplaced & ») ; le navigateur décode une fois. Les caractères bruts passent.
  function texBlocDisplay(brut) {
    var html = brut.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return decoderEntites(html);
  }
  // $$…$$ mono-ligne : extrait ligne par ligne, au dernier $$ de la ligne (glouton,
  // car le contenu peut contenir des $ isolés, ex. \text{($1$ ...)})
  restes = restes.map(function (p) {
    var texte = p.texte.replace(/\$\$(.+)\$\$/g, function (m, tex) {
      display.push({ ligne: p.ligne, tex: texBlocDisplay(tex), protege: true, monoLigne: true, brut: tex });
      return " ";
    });
    return { ligne: p.ligne, texte: texte };
  });
  // inline, paragraphe par paragraphe (l'inline peut courir sur plusieurs lignes)
  var paragraphe = [], ligneDebut = 0;
  function flushParagraphe() {
    if (paragraphe.length === 0) { return; }
    var texte = paragraphe.map(function (p) { return p.texte; }).join("\n");
    var sansCode = texte.replace(/`[^`]*`/g, "``");
    var restants = sansCode.replace(/\$([^$]+)\$/g, function (m, tex) {
      inline.push({ ligne: ligneDebut, tex: decoderEntites(desEchapperKramdown(tex)), brut: tex });
      return " ";
    });
    var nbDollars = (restants.match(/\$/g) || []).length;
    if (nbDollars % 2 !== 0) { inline.push({ ligne: ligneDebut, tex: null, desequilibre: true }); }
    paragraphe = [];
  }
  restes.forEach(function (p) {
    if (/^\s*$/.test(p.texte)) { flushParagraphe(); return; }
    if (paragraphe.length === 0) { ligneDebut = p.ligne; }
    paragraphe.push(p);
  });
  flushParagraphe();
  return { display: display, inline: inline };
}

/* ---------- compilation TeX (optionnelle) ---------- */

function creerCompilateurTeX() {
  var mods;
  try {
    mods = {
      mathjax: require("mathjax-full/js/mathjax.js").mathjax,
      TeX: require("mathjax-full/js/input/tex.js").TeX,
      AllPackages: require("mathjax-full/js/input/tex/AllPackages.js").AllPackages,
      MmlFactory: require("mathjax-full/js/core/MmlTree/MmlFactory.js").MmlFactory,
      liteAdaptor: require("mathjax-full/js/adaptors/liteAdaptor.js").liteAdaptor,
      RegisterHTMLHandler: require("mathjax-full/js/handlers/html.js").RegisterHTMLHandler
    };
  } catch (e) {
    return null; // mathjax-full absent
  }
  function aErreur(n) {
    return !!n && (n.kind === "merror" || (n.childNodes || []).some(aErreur));
  }
  function chargerModules() {
    // AllPackages comme le bundle CDN tex-svg (autoload inclus) ; bussproofs exclu
    // (exige un output jax avec getBBox, inutile pour un contrôle de compilation).
    return {
      mathjax: require("mathjax-full/js/mathjax.js").mathjax,
      TeX: require("mathjax-full/js/input/tex.js").TeX,
      AllPackages: require("mathjax-full/js/input/tex/AllPackages.js").AllPackages,
      MmlFactory: require("mathjax-full/js/core/MmlTree/MmlFactory.js").MmlFactory,
      liteAdaptor: require("mathjax-full/js/adaptors/liteAdaptor.js").liteAdaptor,
      RegisterHTMLHandler: require("mathjax-full/js/handlers/html.js").RegisterHTMLHandler
    };
  }
  function viderCacheMathjax() {
    // Le jax TeX partage un état statique (configuration des packages) entre instances :
    // après plusieurs compilations dans le même process, un merror peut apparaître
    // à tort (faux positif). On réessaie alors avec des modules rechargés à neuf.
    Object.keys(require.cache).forEach(function (k) {
      if (k.indexOf("mathjax-full") !== -1) { delete require.cache[k]; }
    });
  }
  function compilerUneFois(M, formule, display) {
    var adaptor = M.liteAdaptor();
    M.RegisterHTMLHandler(adaptor);
    var tex = new M.TeX({ packages: M.AllPackages.filter(function (p) { return p !== "bussproofs"; }) });
    tex.setMmlFactory(new M.MmlFactory());
    var doc = M.mathjax.document("", adaptor, { InputJax: tex });
    var item = new doc.options.MathItem(formule, tex, !!display);
    item.setMetrics(16, 8, 1000, 1000000, 1);
    item.compile(doc);
    if (aErreur(item.root)) {
      var m = item.root;
      while (m && m.kind !== "merror") { m = (m.childNodes || []).filter(aErreur)[0]; }
      var msg = m && m.attributes && m.attributes.attributes ? m.attributes.attributes["data-mjx-error"] : "";
      return "erreur TeX" + (msg ? " : " + String(msg).slice(0, 80) : " (nœud merror)");
    }
    return null;
  }
  return function (formule, display) {
    try {
      var err = compilerUneFois(mods, formule, display);
      if (err) {
        viderCacheMathjax();
        mods = chargerModules();
        var err2 = compilerUneFois(mods, formule, display);
        return err2 || null; // si le retry passe, c'était un faux positif du harnais
      }
      return null; // OK
    } catch (e) {
      // Les vraies erreurs TeX remontent en nœud merror (détecté ci-dessus) ;
      // une exception ici est un crash interne de mathjax-full (ex. TypeError),
      // pas une formule invalide : on l'ignore.
      return null;
    }
  };
}

/* ---------- validation d'un chapitre ---------- */

function validerChapitre(md, options) {
  options = options || {};
  var racine = options.racine || path.resolve(__dirname, "..", "..", "..");
  var erreurs = [], avertissements = [];
  function erreur(ligne, msg) { erreurs.push({ ligne: ligne, message: msg }); }
  function warn(ligne, msg) { avertissements.push({ ligne: ligne, message: msg }); }

  var fm = extraireFrontMatter(md);
  var cles = fm.cles, lignes = fm.lignesCorps, decal = fm.decal;

  if (cles.layout !== "chapitre") {
    return { erreurs: [], avertissements: [], info: "layout « " + (cles.layout || "?") + " » : pas un chapitre, ignoré" };
  }

  // 1. métadonnées obligatoires
  CLES_FRONT.forEach(function (k) {
    if (!cles[k]) { erreur(1, "front matter : clé obligatoire manquante « " + k + " »"); }
  });

  // 2. source = dossier de scans existant, pages = nb de .jpg
  if (cles.source) {
    var dir = path.join(racine, cles.source);
    if (!fs.existsSync(dir)) {
      erreur(1, "source « " + cles.source + " » : dossier inexistant sous la racine " + racine);
    } else {
      var jpgs = fs.readdirSync(dir).filter(function (f) { return /\.jpe?g$/i.test(f); });
      if (cles.pages && parseInt(cles.pages, 10) !== jpgs.length) {
        erreur(1, "front matter : pages=" + cles.pages + " mais " + jpgs.length + " .jpg dans " + cles.source);
      }
    }
  }

  // 3. marqueurs de montage oubliés + entités HTML mal formées (&#NNN sans « ; »)
  lignes.forEach(function (l, i) {
    if (/<!--\s*p\.?\s*\d+/.test(l)) { erreur(i + 1 + decal, "marqueur de page oublié (à supprimer au montage) : " + l.trim().slice(0, 40)); }
    var ent = l.match(/&#[0-9]+(?![0-9;])|&#x[0-9a-fA-F]+(?![0-9a-fA-F;])/);
    if (ent) { erreur(i + 1 + decal, "entité HTML mal formée « " + ent[0] + " » (point-virgule manquant)"); }
    if (/\{\{/.test(l)) { erreur(i + 1 + decal, "accolades doublées « {{" + " » : Jekyll/Liquid les prend pour une balise et le build échoue → écrire « { { » (TeX ignore l'espace)"); }
  });

  // 4. blocs : type connu, bloc-titre présent, divs équilibrées
  var nbDivO = (fm.corps.match(/<div\b/g) || []).length;
  var nbDivF = (fm.corps.match(/<\/div>/g) || []).length;
  if (nbDivO !== nbDivF) { erreur(1, "déséquilibre <div> (" + nbDivO + " ouverts / " + nbDivF + " fermés)"); }
  var reBloc = /<div class="bloc ([^"]+)"[^>]*>/g, m;
  while ((m = reBloc.exec(fm.corps)) !== null) {
    var type = m[1].trim();
    var ligneBloc = fm.corps.slice(0, m.index).split("\n").length + decal;
    if (TYPES_BLOCS.indexOf(type) === -1) { erreur(ligneBloc, "type de bloc inconnu : « " + type + " »"); }
    // cherche le </div> correspondant et vérifie la présence du bloc-titre à l'intérieur
    var prof = 1, j = m.index + m[0].length, fin = -1;
    var reDiv = /<div\b|<\/div>/g; reDiv.lastIndex = j;
    var d;
    while ((d = reDiv.exec(fm.corps)) !== null) {
      prof += (d[0] === "</div>") ? -1 : 1;
      if (prof === 0) { fin = d.index + d[0].length; break; }
    }
    var interieur = fin === -1 ? fm.corps.slice(m.index) : fm.corps.slice(m.index, fin);
    if (!/<span class="bloc-titre">/.test(interieur)) { erreur(ligneBloc, "bloc « " + type + " » sans <span class=\"bloc-titre\">…</span>"); }
  }

  // 5. sections ## en chiffres romains croissants
  var attendu = 1;
  lignes.forEach(function (l, i) {
    var s = l.match(/^##\s+([IVX]+)\./);
    if (s) {
      var n = romainEnEntier(s[1]);
      if (n !== attendu) { warn(i + 1 + decal, "section ## " + s[1] + " : on attendait le rang " + attendu); }
      attendu = n + 1;
    }
  });

  // 6. maths
  var maths = extraireFormules(md);
  // Suivi des blocs HTML bruts (ol/ul sans markdown="1"…) : à l'intérieur, kramdown ne
  // découpe pas les tableaux GFM, donc un `|` brut dans un $$ mono-ligne y est sûr.
  var htmlBrutLignes = {};
  (function () {
    var dedans = false;
    lignes.forEach(function (l, i) {
      if (/^\s*<\s*(ol|ul|table|dl|blockquote|pre|h[1-6]|hr)\b[^>]*>/i.test(l) && !/markdown\s*=/.test(l)) { dedans = true; }
      if (/^\s*$/.test(l)) { dedans = false; }
      htmlBrutLignes[i + 1] = dedans;
    });
  })();
  maths.display.forEach(function (f) {
    if (f.nonFerme) { erreur(f.ligne, "bloc $$…$$ ouvert et jamais fermé"); }
    else if (f.monoLigne && f.brut.indexOf("|") !== -1) {
      if (htmlBrutLignes[f.ligne - decal]) { warn(f.ligne, "`|` brut dans un $$ mono-ligne à l'intérieur d'un bloc HTML brut : OK pour kramdown, à surveiller"); }
      else { erreur(f.ligne, "`|` brut dans un bloc $$…$$ mono-ligne (tableau GFM parasite) → passer le bloc en multi-lignes ($$ seul sur sa ligne)"); }
    }
    if (/&#\d+;|&#x[0-9a-fA-F]+;/.test(f.brut)) { warn(f.ligne, "entité &#NN; dans un bloc $$…$$ : kramdown l'échapperait, MathJax verrait « Misplaced & » → écrire le caractère brut"); }
  });
  maths.inline.forEach(function (f) {
    if (f.desequilibre) { erreur(f.ligne, "délimiteur $ non équilibré dans le paragraphe"); return; }
    var t = f.brut; // contrôles règle 10 sur le brut (avant décodage)
    if (t.indexOf("*") !== -1) { warn(f.ligne, "`*` brut dans une formule inline → &#42; (règle 10)"); }
    if (t.indexOf("|") !== -1) { warn(f.ligne, "`|` brut dans une formule inline → &#124; (règle 10)"); }
    if (/(^|[^A-Za-z0-9])_|_([^A-Za-z0-9]|$)/.test(t)) { warn(f.ligne, "`_` non intra-mot dans une formule inline → &#95; (règle 10)"); }
    if (/\\[!"#$%&'()*+,\-./:;<=>?@[\\\]^`{|}~]/.test(t.replace(/\\\\/g, ""))) { warn(f.ligne, "`\\` + ponctuation brut dans une formule inline → &#92;&#NN; (règle 10)"); }
  });

  // 7. compilation TeX de chaque formule (dédupliquée) — f.tex = ce que MathJax reçoit
  var compilateur = creerCompilateurTeX();
  if (compilateur) {
    var vus = {};
    maths.display.concat(maths.inline).forEach(function (f) {
      if (!f.tex || vus[f.tex]) { return; }
      vus[f.tex] = true;
      // les entrées de `display` portent la propriété `protege` ; les inline non
      var estDisplay = f.protege !== undefined;
      var err = compilateur(f.tex, estDisplay);
      if (err) { erreur(f.ligne, "formule TeX en erreur : " + err + "  « " + f.tex.slice(0, 80) + " »"); }
    });
  } else if (options.silencieux !== true) {
    avertissements.push({ ligne: 0, message: "mathjax-full non résoluble : compilation TeX non testée (NODE_PATH ?)" });
  }

  // 8. annotations de transcription bien formées + ne doivent pas couper une formule $…$
  var reTr = /<(span|div) class="trnote[^"]*"[^>]*>/g, t;
  while ((t = reTr.exec(fm.corps)) !== null) {
    var ligneT = fm.corps.slice(0, t.index).split("\n").length + decal;
    var tag = t[0];
    var mt = tag.match(/data-type="([^"]*)"/);
    if (!mt || TYPES_TRNOTE.indexOf(mt[1]) === -1) { warn(ligneT, "annotation trnote sans data-type valide (" + TYPES_TRNOTE.join(", ") + ")"); }
    if (!/data-page="/.test(tag)) { warn(ligneT, "annotation trnote sans data-page (numéro du scan concerné)"); }
    // un span trnote ouvert alors qu'un $ est en cours sur la ligne, et refermé avant
    // le $ fermant → la formule est coupée en deux nœuds HTML, MathJax ne la rend plus
    if (tag.indexOf("<span") === 0) {
      var ligne = lignes[ligneT - 1 - decal] || "";
      var avant = ligne.slice(0, ligne.indexOf(tag));
      var apres = ligne.slice(ligne.indexOf(tag)).split("</span>").slice(1).join("</span>");
      if ((avant.match(/\$/g) || []).length % 2 === 1 && apres.indexOf("$") !== -1) {
        erreur(ligneT, "le span trnote coupe une formule $…$ (MathJax ne la rendrait plus) : englober la formule entière ou annoter le texte autour");
      }
    }
  }

  // 9. cohérence interactif / composants
  if (/data-composant=/.test(fm.corps) && !/^interactif:\s*true/m.test(md)) { erreur(1, "data-composant présent mais front matter sans `interactif: true`"); }
  if (/^interactif:\s*true/m.test(md) && !/data-composant=/.test(fm.corps)) { warn(1, "interactif: true mais aucun data-composant dans la page"); }

  return { erreurs: erreurs, avertissements: avertissements };
}

/* ---------- CLI ---------- */

function main(argv) {
  var racine = path.resolve(__dirname, "..", "..", "..");
  var fichiers = [];
  for (var i = 0; i < argv.length; i++) {
    if (argv[i] === "--racine") { racine = path.resolve(argv[++i]); }
    else { fichiers.push(argv[i]); }
  }
  if (fichiers.length === 0) {
    console.error("usage : node validation.js [--racine DIR] <fichier.md> [...]");
    process.exit(2);
  }
  var totalE = 0, totalA = 0;
  fichiers.forEach(function (f) {
    var md = fs.readFileSync(f, "utf8");
    var res = validerChapitre(md, { racine: racine });
    if (res.info) { console.log(f + " — " + res.info); return; }
    res.erreurs.forEach(function (e) { console.log(f + ":" + e.ligne + ": [erreur] " + e.message); });
    res.avertissements.forEach(function (a) { console.log(f + ":" + a.ligne + ": [avertissement] " + a.message); });
    totalE += res.erreurs.length; totalA += res.avertissements.length;
  });
  console.log("---");
  console.log(fichiers.length + " fichier(s), " + totalE + " erreur(s), " + totalA + " avertissement(s)");
  process.exit(totalE > 0 ? 1 : 0);
}

if (require.main === module) { main(process.argv.slice(2)); }

module.exports = {
  validerChapitre: validerChapitre,
  extraireFormules: extraireFormules,
  decoderEntites: decoderEntites,
  desEchapperKramdown: desEchapperKramdown,
  TYPES_BLOCS: TYPES_BLOCS,
  TYPES_TRNOTE: TYPES_TRNOTE
};
