/* annotations.js — bouton d'affichage des annotations de transcription (.trnote).
 *
 * Chargé automatiquement, uniquement sur les pages dont le contenu contient
 * « trnote » (voir _layouts/chapitre.html) : aucun besoin de Plotly.
 *
 * Comportement : les annotations sont MASQUÉES par défaut (le texte annoté se
 * lit normalement). Le bouton « Annotations de transcription (n) » ajouté à
 * l'en-tête du chapitre ajoute/retire la classe `trnotes-on` sur <body>, qui
 * révèle les soulignements, couleurs et infobulles (voir style.css).
 * L'état choisi est persisté en localStorage.
 *
 * Utilisable aussi hors navigateur (Node) : module.exports = { TYPES, libelle }.
 */
(function () {
  "use strict";

  /* Types d'annotation autorisés (data-type) et libellé par défaut de l'infobulle. */
  var TYPES = {
    "inferé": "Passage rempli par inférence à partir du contexte (zone illisible sur le scan)",
    "incertain": "Passage déchiffré avec un doute — relecture du scan recommandée",
    "illisible": "Passage illisible sur le scan, non transcrit",
    "corrigé": "Erreur de transcription corrigée après validation sémantique"
  };

  /* Libellé d'infobulle par défaut pour un type (+ numéro de page du scan si connu). */
  function libelle(type, page) {
    var base = TYPES[type] || ("Annotation de transcription (type « " + type + " » inconnu)");
    if (page) { base += " — scan p. " + page; }
    return base;
  }

  /* Prépare le DOM : infobulle par défaut, focus clavier (tap mobile → :focus). */
  function preparer(root) {
    var notes = root.querySelectorAll(".trnote, .trnote-bloc");
    notes.forEach(function (el) {
      if (!el.getAttribute("data-note")) {
        el.setAttribute("data-note", libelle(el.getAttribute("data-type") || "", el.getAttribute("data-page") || ""));
      }
      if (!el.hasAttribute("tabindex")) { el.setAttribute("tabindex", "0"); }
      el.setAttribute("role", "note");
    });
    return notes.length;
  }

  function init() {
    var n = preparer(document);
    if (n === 0) { return; }
    var header = document.querySelector(".chapitre-header");
    if (!header) { return; }

    var barre = document.createElement("p");
    barre.className = "trnotes-barre";
    var bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "trnotes-bouton";
    bouton.setAttribute("aria-pressed", "false");
    bouton.innerHTML = 'Annotations de transcription (<span class="n">' + n + "</span>)";

    function appliquer(on) {
      document.body.classList.toggle("trnotes-on", on);
      bouton.setAttribute("aria-pressed", String(on));
      try { localStorage.setItem("trnotes-on", on ? "1" : "0"); } catch (e) { /* stockage indisponible : session seule */ }
    }
    bouton.addEventListener("click", function () {
      appliquer(!document.body.classList.contains("trnotes-on"));
    });
    barre.appendChild(bouton);
    header.appendChild(barre);

    var on = false;
    try { on = localStorage.getItem("trnotes-on") === "1"; } catch (e) { /* idem */ }
    if (on) { appliquer(true); }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { TYPES: TYPES, libelle: libelle, preparer: preparer };
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
