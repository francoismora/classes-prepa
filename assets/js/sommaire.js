/**
 * Sommaire automatique pour les pages chapitre.
 * Scanne les <h2> de l'article et génère une liste de liens d'ancrage.
 * Affiché en sidebar sur desktop, repliable en overlay sur mobile.
 */
(function () {
  'use strict';

  function slugify(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  function buildSommaire() {
    var article = document.querySelector('article.chapitre');
    if (!article) return;

    var headings = article.querySelectorAll('h2');
    if (headings.length === 0) return;

    // Générer les IDs s'ils n'existent pas
    headings.forEach(function (h, i) {
      if (!h.id) {
        h.id = slugify(h.textContent) || ('section-' + i);
      }
    });

    // Construire la liste
    var list = document.createElement('ul');
    list.className = 'sommaire-liste';

    headings.forEach(function (h) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Fermer l'overlay mobile
        closeOverlay();
      });
      li.appendChild(a);
      list.appendChild(li);
    });

    // Injecter dans le conteneur
    var container = document.getElementById('sommaire-container');
    if (container) {
      var title = document.createElement('p');
      title.className = 'sommaire-titre';
      title.textContent = 'Sommaire';
      container.appendChild(title);
      container.appendChild(list);
    }

    // Bouton mobile
    var toggle = document.getElementById('sommaire-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var overlay = document.getElementById('sommaire-overlay');
        if (overlay) {
          overlay.classList.toggle('open');
          document.body.classList.toggle('sommaire-open');
        }
      });
    }

    // Fermer l'overlay au clic sur le fond
    var overlay = document.getElementById('sommaire-overlay');
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeOverlay();
      });
    }

    function closeOverlay() {
      if (overlay) overlay.classList.remove('open');
      document.body.classList.remove('sommaire-open');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildSommaire);
  } else {
    buildSommaire();
  }
})();
