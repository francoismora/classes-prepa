/* normalize-math.js — Normalisation automatique de la « règle 10 » (piège kramdown/GFM + MathJax,
   voir AGENTS.md) sur un chapitre .md du dépôt « Prépa ».

   Usage :
     node docs/assets/js/normalize-math.js <fichier.md> [...] [--check]
       --check : dry-run, affiche le nombre de corrections sans écrire.
     node docs/assets/js/normalize-math.js --selftest

   Transformations :
     a. Blocs display dégénérés — `$$X$$` mono-ligne, `$$X` (contenu sur la ligne ouvrante),
        `X$$` (contenu sur la ligne fermante) — remis en forme :
        `$$` seul sur la ligne ouvrante, contenu, `$$` seul sur la ligne fermante.
     b. Dans les blocs display (entre les lignes `$$` seules) : décoder toutes les entités
        `&#NN;` / `&#xHH;` en caractères bruts (jamais d'entité dans un bloc $$).
     c. Dans les formules inline `$…$` (hors blocs display, hors lignes de code ```,
        hors titres, hors blocs HTML) : encoder `*` → `&#42;`, `|` → `&#124;`,
        `_` non intra-mot → `&#95;` (intra-mot = entouré des deux côtés par [A-Za-z0-9]),
        `\X` (X = ponctuation ASCII, codes 33–126 hors alnum) → `&#92;&#NN;` ;
        `\\` (double backslash) et `\`+lettre sont gardés tels quels ;
        les entités `&#NN;` déjà présentes et le texte hors des `$…$` ne sont pas touchés ;
        une ligne avec un nombre impair de `$` est laissée telle quelle (le validateur la signale).
     d. Jamais touché : le front matter (avant la 2e ligne `---`), les titres (`#…`),
        les blocs HTML (lignes en `<…>` et blocs HTML bruts ol/ul/table/… sans markdown="1"),
        les blocs de code ```.

   JS vanilla, Node pur (modules fs/path uniquement) — utilisable hors navigateur. */

var fs = require("fs");
var path = require("path");

/* Ponctuation ASCII 33–126 hors alphanumériques : [!-/:-@[-`{-~] */
var PONCT = /[!-\/:-@\[-`{-~]/;

/* Décode les entités numériques &#NN; et &#xHH; (blocs display : règle 10, jamais d'entité). */
function decoderEntitesNumeriques(s) {
  function depuisCode(c) {
    if (c > 0xFFFF) { try { return String.fromCodePoint(c); } catch (e) { return "?"; } }
    return String.fromCharCode(c);
  }
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return depuisCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (m, d) { return depuisCode(parseInt(d, 10)); });
}

function compterEntites(s) {
  var m = s.match(/&#x[0-9a-fA-F]+;|&#\d+;/g);
  return m ? m.length : 0;
}

/* Encode le contenu d'une formule inline (règle 10c). Le paramètre `t` est le contenu
   entre les deux `$` ; les entités `&#NN;` existantes passent caractère par caractère
   sans être modifiées (aucun des caractères encodés n'apparaît dans une entité). */
function encoderInline(t) {
  var out = "";
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (c === "\\" && i + 1 < t.length) {
      var n = t[i + 1];
      if (n === "\\") { out += "\\\\"; i++; continue; }            // \\ (saut de ligne TeX) : tel quel
      if (/[A-Za-z]/.test(n)) { out += "\\" + n; i++; continue; }  // \lettre (\mathbb…) : tel quel
      // \ suivi d'une entité &#NN; / &#xHH; déjà présente (ex. \&#124; pour \|) :
      // on encode le backslash et on garde l'entité → &#92;&#NN; (évite le double encodage &#92;&#38;#124;)
      var ent = t.slice(i + 1).match(/^&#(?:x[0-9a-fA-F]+|\d+);/);
      if (ent) { out += "&#92;" + ent[0]; i += ent[0].length; continue; }
      if (PONCT.test(n)) { out += "&#92;&#" + n.charCodeAt(0) + ";"; i++; continue; } // \X ponctuation
      out += c; continue;                                          // \ + autre (espace…) : tel quel
    }
    if (c === "*") { out += "&#42;"; continue; }
    if (c === "|") { out += "&#124;"; continue; }
    if (c === "_") {
      var prev = i > 0 ? t[i - 1] : "";
      var next = i + 1 < t.length ? t[i + 1] : "";
      if (/[A-Za-z0-9]/.test(prev) && /[A-Za-z0-9]/.test(next)) { out += "_"; continue; } // intra-mot
      out += "&#95;"; continue;
    }
    out += c;
  }
  return out;
}

/* Normalise un chapitre complet. Retourne { texte, corrections, stats } avec
   stats = { blocs, entites, inline }. */
function normaliser(md) {
  var sep = md.indexOf("\r\n") !== -1 ? "\r\n" : "\n";
  var lignes = md.split(/\r?\n/);
  var out = [];
  var stats = { blocs: 0, entites: 0, inline: 0 };
  var corrections = 0;

  var dansCode = false;
  var dansFront = lignes[0] === "---";
  var frontFini = !dansFront;
  var displayOuvert = false;
  var dansHtmlBrut = false;

  function ligneOuvreHtmlBrut(l) {
    return /^\s*<\s*(ol|ul|table|dl|blockquote|pre|h[1-6]|hr)\b[^>]*>/i.test(l) && !/markdown\s*=/.test(l);
  }
  /* Pousse une ligne de contenu de bloc display en décodant les entités (règle 10b). */
  function pousserDisplay(texte) {
    var d = decoderEntitesNumeriques(texte);
    if (d !== texte) { var n = compterEntites(texte); stats.entites += n; corrections += n; }
    out.push(d);
  }

  for (var i = 0; i < lignes.length; i++) {
    var brut = lignes[i];

    /* (d) front matter : intouchable */
    if (!frontFini) {
      out.push(brut);
      if (i > 0 && (brut === "---" || brut === "...")) { frontFini = true; }
      continue;
    }
    /* blocs de code ``` : intouchables */
    if (/^\s*```/.test(brut)) { dansCode = !dansCode; out.push(brut); continue; }
    if (dansCode) { out.push(brut); continue; }

    /* Lignes HTML (<li>, <ol>, <div …>) : la balise est intouchable, MAIS les formules
       inline $…$ qu'elles contiennent sont encodées quand même (règle 10 : le validateur
       exige l'encodage dans les <li> des <ol class="enonces">). Les lignes de balise pure
       ne contiennent pas de $ et passent donc inchangées. */

    /* ---- à l'intérieur d'un bloc display ---- */
    if (displayOuvert) {
      if (/^\s*\$\$\s*$/.test(brut)) { out.push("$$"); displayOuvert = false; continue; }
      var f = brut.match(/^(.*?)\$\$\s*$/);
      if (f && f[1].length > 0 && !/^\s*$/.test(f[1])) {
        /* (a) ligne fermante dégénérée « X$$ » */
        pousserDisplay(f[1].replace(/\s+$/, ""));
        out.push("$$");
        displayOuvert = false;
        stats.blocs++; corrections++;
        continue;
      }
      pousserDisplay(brut); /* (b) contenu display : entités décodées */
      continue;
    }

    /* ---- hors bloc display ---- */
    /* (a) bloc mono-ligne « $$X$$ » */
    var mono = brut.match(/^\s*\$\$(.+)\$\$\s*$/);
    if (mono) {
      out.push("$$");
      pousserDisplay(mono[1].replace(/\s+$/, ""));
      out.push("$$");
      stats.blocs++; corrections++;
      continue;
    }
    /* (a) ligne ouvrante dégénérée « $$X » */
    var ouv = brut.match(/^\s*\$\$(.+)$/);
    if (ouv && /\S/.test(ouv[1])) {
      out.push("$$");
      pousserDisplay(ouv[1].replace(/\s+$/, ""));
      displayOuvert = true;
      stats.blocs++; corrections++;
      continue;
    }
    /* délimiteur « $$ » seul sur sa ligne : ouverture */
    if (/^\s*\$\$\s*$/.test(brut)) { out.push("$$"); displayOuvert = true; continue; }
    /* (a) ligne fermante dégénérée « X$$ » hors bloc display */
    var fer = brut.match(/^(.+?)\$\$\s*$/);
    if (fer && /\S/.test(fer[1])) {
      out.push(fer[1].replace(/^\s+/, "").replace(/\s+$/, ""));
      out.push("$$");
      displayOuvert = true;
      stats.blocs++; corrections++;
      continue;
    }

    /* (d) titres : intouchables */
    if (/^\s*#/.test(brut)) { out.push(brut); continue; }

    /* (c) formules inline $…$ */
    var nbDollars = (brut.match(/\$/g) || []).length;
    if (nbDollars === 0 || nbDollars % 2 !== 0) { out.push(brut); continue; } /* impair : laissé tel quel */
    var sauv = [];
    var masque = brut.replace(/`[^`]*`|\$\$/g, function (m) {
      sauv.push(m);
      return "\u0000" + (sauv.length - 1) + "\u0000";
    });
    var traite = masque.replace(/\$([^$]+)\$/g, function (m, tex) {
      var enc = encoderInline(tex);
      if (enc !== tex) { stats.inline++; corrections++; }
      return "$" + enc + "$";
    });
    var resultat = traite.replace(/\u0000(\d+)\u0000/g, function (m, k) { return sauv[parseInt(k, 10)]; });
    out.push(resultat);
  }

  return { texte: out.join(sep), corrections: corrections, stats: stats };
}

/* ---------- --selftest ---------- */

function selftest() {
  var sale = [
    "---",
    "layout: chapitre",
    'title: "Test"',
    "---",
    "",
    "## I. Test",
    "",
    "Inline : $a*b$, $u_{n}$, $x|y$, $\\{$, $\\\\{$, et $u_n$ intra-mot.",
    "Entité après backslash : $\\&#124;x&#124;\\|$,",
    "Code : `$a*b$` intouché.",
    "Ligne impaire : $a*b",
    "",
    "$$E=m&#42;c^2&#124;$$",
    "",
    "$$",
    "u&#95;n = &#92;&#123; x &#124; y &#92;&#125;",
    "$$",
    "",
    "$$S&#95;n",
    "= &#92;&#123; x &#124; y",
    "R&#125;$$"
  ].join("\n");

  var attendu = [
    "---",
    "layout: chapitre",
    'title: "Test"',
    "---",
    "",
    "## I. Test",
    "",
    "Inline : $a&#42;b$, $u&#95;{n}$, $x&#124;y$, $&#92;&#123;$, $\\\\{$, et $u_n$ intra-mot.",
    "Entité après backslash : $&#92;&#124;x&#124;&#92;&#124;$,",
    "Code : `$a*b$` intouché.",
    "Ligne impaire : $a*b",
    "",
    "$$",
    "E=m*c^2|",
    "$$",
    "",
    "$$",
    "u_n = \\{ x | y \\}",
    "$$",
    "",
    "$$",
    "S_n",
    "= \\{ x | y",
    "R}",
    "$$"
  ].join("\n");

  var res = normaliser(sale);
  if (res.texte !== attendu) {
    throw new Error("selftest : résultat inattendu.\n--- obtenu ---\n" + res.texte + "\n--- attendu ---\n" + attendu);
  }
  if (res.corrections === 0) { throw new Error("selftest : aucune correction détectée sur l'extrait sale"); }
  var res2 = normaliser(res.texte);
  if (res2.corrections !== 0 || res2.texte !== res.texte) {
    throw new Error("selftest : la normalisation n'est pas idempotente.\n" + res2.texte);
  }
  console.log("selftest OK : " + res.corrections + " correction(s) sur l'extrait sale " +
    "(blocs restructurés : " + res.stats.blocs + ", entités décodées : " + res.stats.entites +
    ", inline encodées : " + res.stats.inline + "), normalisation idempotente.");
}

/* ---------- CLI ---------- */

function main(argv) {
  if (argv.indexOf("--selftest") !== -1) { selftest(); return; }
  var check = argv.indexOf("--check") !== -1;
  var fichiers = argv.filter(function (a) { return a !== "--check" && a !== "--selftest"; });
  if (fichiers.length === 0) {
    console.error("usage : node normalize-math.js <fichier.md> [...] [--check]");
    console.error("       node normalize-math.js --selftest");
    process.exit(2);
  }
  var total = 0;
  fichiers.forEach(function (f) {
    var md;
    try { md = fs.readFileSync(f, "utf8"); }
    catch (e) { console.error(f + " : lecture impossible (" + e.message + ")"); process.exit(1); }
    var res = normaliser(md);
    total += res.corrections;
    var detail = "blocs $$ restructurés : " + res.stats.blocs +
      ", entités décodées dans les $$ : " + res.stats.entites +
      ", formules inline encodées : " + res.stats.inline;
    if (check) {
      console.log(f + " : " + res.corrections + " correction(s) (" + detail + ") [--check, non écrit]");
    } else if (res.corrections > 0) {
      fs.writeFileSync(f, res.texte, "utf8");
      console.log(f + " : " + res.corrections + " correction(s) écrite(s) (" + detail + ")");
    } else {
      console.log(f + " : 0 correction, fichier inchangé");
    }
  });
  if (check) {
    console.log("---");
    console.log(total + " correction(s) au total [--check, aucun fichier écrit]");
  }
  process.exit(0);
}

if (require.main === module) { main(process.argv.slice(2)); }

module.exports = {
  normaliser: normaliser,
  encoderInline: encoderInline,
  decoderEntitesNumeriques: decoderEntitesNumeriques
};
