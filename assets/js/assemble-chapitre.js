/* assemble-chapitre.js — Montage d'un chapitre .md du dépôt « Prépa » à partir de plages
   transcrites (sous-agents), selon la règle 9 de AGENTS.md.

   Usage :
     node docs/assets/js/assemble-chapitre.js \
       --out <chemin.md> --title "Suites d'applications" --numero 3 \
       --matiere "Mathématiques" --matiere_slug math --niveau "Math Spé" --niveau_slug math-spe \
       --partie "Analyse" --source "Math/Math Spé/Analyse/03 Suites d'applications" \
       --pages 16 --plages plage-a.md,plage-b.md [--check]
     node docs/assets/js/assemble-chapitre.js --selftest

   Actions :
     - lit les plages dans l'ordre (séparateur virgule) et les concatène ;
     - supprime les lignes marqueurs `<!-- p. NNN … -->` ;
     - ne reprend PAS le titre `# …` de la première page (le layout ajoute déjà le <h1>,
       règle 9) ;
     - compacte les lignes vides multiples en une seule ;
     - pose le front matter complet (layout: chapitre + les champs passés) puis le corps,
       écrits avec fs.writeFileSync en UTF-8 — les apostrophes (ex. « Suites d'applications »)
       sont préservées telles quelles ;
     - --check : affiche un résumé sans écrire ;
     - --selftest : assemble deux mini-plages dans un .md temporaire de /tmp, relit et assert.

   JS vanilla, Node pur (modules fs/path uniquement) — utilisable hors navigateur. */

var fs = require("fs");
var path = require("path");

var CLES_REQUIS = ["out", "title", "numero", "matiere", "matiere_slug", "niveau", "niveau_slug", "partie", "source", "pages"];

function usage() {
  console.error("usage : node assemble-chapitre.js --out <chemin.md> --title \"…\" --numero N --matiere \"…\" " +
    "--matiere_slug … --niveau \"…\" --niveau_slug … --partie \"…\" --source \"…\" --pages N " +
    "--plages p1.md,p2.md [--check]");
  console.error("       node assemble-chapitre.js --selftest");
  process.exit(2);
}

function analyserArgs(argv) {
  var a = { check: false, selftest: false, plages: [] };
  for (var i = 0; i < argv.length; i++) {
    var k = argv[i];
    if (k === "--check") { a.check = true; continue; }
    if (k === "--selftest") { a.selftest = true; continue; }
    if (k === "--plages") {
      if (i + 1 >= argv.length) { usage(); }
      a.plages = argv[++i].split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      continue;
    }
    if (k.slice(0, 2) === "--") {
      if (i + 1 >= argv.length) { usage(); }
      a[k.slice(2)] = argv[++i];
      continue;
    }
    usage();
  }
  return a;
}

/* Échappement minimal pour une valeur YAML entre guillemets doubles : les apostrophes
   restent telles quelles (ex. "Suites d'applications"). */
function yamlQuote(v) {
  return '"' + String(v).replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
}

/* Front matter complet, dans l'ordre des clés de validation.js (CLES_FRONT, règle 9). */
function frontMatter(c) {
  return [
    "---",
    "layout: chapitre",
    "title: " + yamlQuote(c.title),
    "numero: " + c.numero,
    "matiere: " + yamlQuote(c.matiere),
    "matiere_slug: " + yamlQuote(c.matiere_slug),
    "niveau: " + yamlQuote(c.niveau),
    "niveau_slug: " + yamlQuote(c.niveau_slug),
    "partie: " + yamlQuote(c.partie),
    "source: " + yamlQuote(c.source),
    "pages: " + c.pages,
    "---"
  ].join("\n");
}

/* Assemble les plages en un chapitre complet.
   Retourne { texte, marqueurs, compactions, titreH1, lignesLues, lignesCorps }. */
function assembler(fichiersPlages, champs) {
  var parties = fichiersPlages.map(function (p) { return fs.readFileSync(p, "utf8"); });
  var lignes = parties.join("\n").split(/\r?\n/);
  var corps = [];
  var marqueurs = 0, compactions = 0, titreH1 = false;

  for (var i = 0; i < lignes.length; i++) {
    var l = lignes[i];
    /* marqueurs de montage <!-- p. NNN … --> : supprimés (règle 9) */
    if (/<!--\s*p\.?\s*\d+/.test(l)) { marqueurs++; continue; }
    if (/^\s*$/.test(l)) {
      /* compaction des lignes vides multiples en une seule (les vides de tête sont ignorées) */
      if (corps.length > 0) {
        if (/^\s*$/.test(corps[corps.length - 1])) { compactions++; }
        else { corps.push(""); }
      }
      continue;
    }
    /* pas de reprise du titre # de la première page (le layout pose déjà le <h1>, règle 9) */
    if (corps.length === 0 && /^#\s+/.test(l)) { titreH1 = true; continue; }
    corps.push(l);
  }
  while (corps.length > 0 && /^\s*$/.test(corps[corps.length - 1])) { corps.pop(); }

  var texte = frontMatter(champs) + "\n\n\n" + corps.join("\n") + "\n";
  return {
    texte: texte,
    marqueurs: marqueurs,
    compactions: compactions,
    titreH1: titreH1,
    lignesLues: lignes.length,
    lignesCorps: corps.length
  };
}

/* ---------- --selftest ---------- */

function selftest() {
  var dir = fs.mkdtempSync(path.join("/tmp", "assemble-chapitre-selftest-"));
  try {
    var pA = path.join(dir, "plage-a.md");
    var pB = path.join(dir, "plage-b.md");
    var out = path.join(dir, "chapitre.md");
    fs.writeFileSync(pA, "<!-- p. 001 -->\n\n# Suites d'applications\n\n\nContenu A avec $a&#42;b$.\n\n<!-- p. 002 -->\n", "utf8");
    fs.writeFileSync(pB, "<!-- p. 003 -->\n\nContenu B.\n\n\n\nFin du chapitre.\n", "utf8");

    var champs = {
      title: "Suites d'applications",
      numero: "3",
      matiere: "Mathématiques",
      matiere_slug: "math",
      niveau: "Math Spé",
      niveau_slug: "math-spe",
      partie: "Analyse",
      source: "Math/Math Spé/Analyse/03 Suites d'applications",
      pages: "16"
    };
    var res = assembler([pA, pB], champs);
    fs.writeFileSync(out, res.texte, "utf8");
    var relu = fs.readFileSync(out, "utf8");

    if (relu.indexOf("layout: chapitre") === -1) { throw new Error("selftest : layout manquant"); }
    if (relu.indexOf('title: "Suites d\'applications"') === -1) {
      throw new Error("selftest : l'apostrophe du title n'est pas préservée :\n" + relu.split("\n").slice(0, 4).join("\n"));
    }
    if (relu.indexOf('source: "Math/Math Spé/Analyse/03 Suites d\'applications"') === -1) {
      throw new Error("selftest : le champ source n'est pas correct");
    }
    if (/<!--\s*p\.?\s*\d+/.test(relu)) { throw new Error("selftest : marqueur <!-- p. --> restant"); }
    if (/^#/m.test(relu)) { throw new Error("selftest : le titre # de la première page devrait être supprimé"); }
    var sep = relu.indexOf("\n---\n");
    var corps = sep === -1 ? "" : relu.slice(sep + 5);
    if (corps.indexOf("\n\n\n") !== -1) { throw new Error("selftest : lignes vides non compactées"); }
    if (corps.indexOf("Contenu A") === -1 || corps.indexOf("Contenu B") === -1 || corps.indexOf("Fin du chapitre.") === -1) {
      throw new Error("selftest : contenu perdu au montage");
    }
    if (res.marqueurs !== 3) { throw new Error("selftest : attendait 3 marqueurs supprimés, vu " + res.marqueurs); }
    if (!res.titreH1) { throw new Error("selftest : le titre # de la première page n'a pas été détecté"); }
    console.log("selftest OK : front matter posé avec l'apostrophe de « Suites d'applications » préservée, " +
      "3 marqueurs <!-- p. --> supprimés, lignes vides compactées, titre # de la première page supprimé.");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/* ---------- CLI ---------- */

function main(argv) {
  var a = analyserArgs(argv);
  if (a.selftest) { selftest(); return; }

  for (var i = 0; i < CLES_REQUIS.length; i++) {
    if (a[CLES_REQUIS[i]] === undefined) { console.error("argument manquant : --" + CLES_REQUIS[i]); usage(); }
  }
  if (!a.plages || a.plages.length === 0) { console.error("argument manquant : --plages p1.md,p2.md"); usage(); }

  var fichiers = a.plages.map(function (p) { return path.resolve(p); });
  fichiers.forEach(function (f) {
    if (!fs.existsSync(f)) { console.error("plage introuvable : " + f); process.exit(1); }
  });

  var res = assembler(fichiers, a);

  if (a.check) {
    console.log("[--check] aucun fichier écrit");
    console.log("sortie prévue : " + path.resolve(a.out));
    console.log("--- front matter ---");
    console.log(frontMatter(a));
    console.log("--- résumé ---");
    console.log("plages : " + fichiers.length + " (" + a.plages.join(", ") + ")");
    console.log("lignes lues : " + res.lignesLues + " → corps : " + res.lignesCorps + " lignes");
    console.log("marqueurs <!-- p. --> supprimés : " + res.marqueurs +
      ", lignes vides compactées : " + res.compactions +
      (res.titreH1 ? ", titre # de la première page supprimé" : ", pas de titre # en tête"));
    return;
  }

  fs.writeFileSync(a.out, res.texte, "utf8");
  console.log(path.resolve(a.out) + " écrit (" + Buffer.byteLength(res.texte, "utf8") + " octets) : " +
    res.marqueurs + " marqueur(s) <!-- p. --> supprimé(s), " + res.compactions + " ligne(s) vide(s) compactée(s)" +
    (res.titreH1 ? ", titre # de la première page supprimé" : "") + ", " + res.lignesCorps + " lignes de corps.");
  process.exit(0);
}

if (require.main === module) { main(process.argv.slice(2)); }

module.exports = {
  assembler: assembler,
  frontMatter: frontMatter,
  yamlQuote: yamlQuote
};
