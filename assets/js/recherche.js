/**
 * Recherche côté client avec Lunr.js.
 * Charge search-index.json, construit l'index Lunr et affiliche les résultats.
 */
(function () {
  'use strict';

  var BASEURL = '/classes-prepa';
  var index = null;
  var documents = [];

  function loadIndex(callback) {
    if (index) { callback(); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', BASEURL + '/assets/js/search-index.json', true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        documents = JSON.parse(xhr.responseText);
        index = lunr(function () {
          this.ref('id');
          this.field('title', { boost: 10 });
          this.field('matiere');
          this.field('niveau');
          this.field('partie');
          this.field('content');
          documents.forEach(function (doc) { this.add(doc); }, this);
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
      var re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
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
    results.slice(0, 20).forEach(function (ref) {
      var doc = documents.find(function (d) { return d.id === ref.ref; });
      if (!doc) return;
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
      loadIndex();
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
