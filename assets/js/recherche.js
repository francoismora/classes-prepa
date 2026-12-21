/**
 * Recherche côté client avec Lunr.js.
 * Charge search-index.json, construit l'index Lunr et affiche les résultats.
 */
(function () {
  'use strict';

  var BASEURL = '/classes-prepa';
  var index = null;
  var docById = {};   // Map id → document, pour lookup rapide

  function loadIndex(callback) {
    if (index) { callback(); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', BASEURL + '/assets/js/search-index.json', true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status !== 200) {
          console.error('Recherche : impossible de charger l\'index', xhr.status);
          return;
        }
        var docs = JSON.parse(xhr.responseText);
        docs.forEach(function (d) { docById[String(d.id)] = d; });
        index = lunr(function () {
          this.ref('id');
          this.field('title', { boost: 10 });
          this.field('matiere');
          this.field('niveau');
          this.field('partie');
          this.field('content');
          docs.forEach(function (doc) { this.add(doc); }, this);
        });
        callback();
      }
    };
    xhr.send();
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function highlight(text, query) {
    if (!query) return escapeHtml(text);
    var escaped = escapeHtml(text);
    var terms = query.trim().split(/\s+/).filter(Boolean);
    terms.forEach(function (term) {
      var safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var re = new RegExp('(' + safe + ')', 'gi');
      escaped = escaped.replace(re, '<mark>$1</mark>');
    });
    return escaped;
  }

  function displayResults(results, query) {
    var container = document.getElementById('recherche-resultats');
    if (!container) return;

    if (results.length === 0) {
      container.innerHTML = '<p class="recherche-aucun">Aucun résultat pour « ' + escapeHtml(query) + ' ».</p>';
      container.style.display = 'block';
      return;
    }

    var html = '<p class="recherche-count">' + results.length + ' résultat(s)</p><ul class="recherche-liste">';
    var shown = 0;
    results.slice(0, 20).forEach(function (ref) {
      // Lunr retourne ref en string ; on lookup dans docById avec String()
      var doc = docById[String(ref.ref)];
      if (!doc) {
        console.warn('Recherche : document introuvable pour ref', ref.ref);
        return;
      }
      shown++;
      var meta = [doc.matiere, doc.niveau, doc.partie].filter(Boolean).join(' · ');
      html += '<li class="recherche-item">'
        + '<a href="' + doc.url + '" class="recherche-titre">' + highlight(doc.title, query) + '</a>'
        + (meta ? '<span class="recherche-meta">' + escapeHtml(meta) + '</span>' : '')
        + '</li>';
    });
    html += '</ul>';
    if (results.length > 20) {
      html += '<p class="recherche-count">… et ' + (results.length - 20) + ' autre(s).</p>';
    }
    if (shown === 0) {
      html = '<p class="recherche-aucun">Erreur : résultats trouvés mais documents introuvables. Voir console.</p>';
    }
    container.innerHTML = html;
    container.style.display = 'block';
  }

  function performSearch(query) {
    if (!index || !query.trim()) {
      var container = document.getElementById('recherche-resultats');
      if (container) container.style.display = 'none';
      return;
    }
    var results = index.search(query);
    displayResults(results, query);
  }

  function init() {
    var input = document.getElementById('recherche-input');
    if (!input) return;

    var debounceTimer;
    input.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      var q = input.value;
      debounceTimer = setTimeout(function () {
        loadIndex(function () { performSearch(q); });
      }, 200);
    });

    input.addEventListener('focus', function () {
      loadIndex(function () {});
    });

    // Fermer les résultats au clic ailleurs
    document.addEventListener('click', function (e) {
      var container = document.getElementById('recherche-resultats');
      var wrapper = document.getElementById('recherche-wrapper');
      if (container && wrapper && !wrapper.contains(e.target)) {
        container.style.display = 'none';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
