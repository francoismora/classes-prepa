/**
 * Recherche côté client avec Lunr.js — version simplifiée.
 */
(function () {
  'use strict';

  var BASEURL = '/classes-prepa';
  var index = null;
  var docById = {};

  function loadIndex(callback) {
    if (index) { callback(); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', BASEURL + '/assets/js/search-index.json', true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        var docs = JSON.parse(xhr.responseText);
        docs.forEach(function (d) { docById[String(d.id)] = d; });
        index = lunr(function () {
          this.ref('id');
          this.field('title', { boost: 10 });
          this.field('content');
          docs.forEach(function (doc) { this.add(doc); }, this);
        });
        callback();
      }
    };
    xhr.send();
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function displayResults(results) {
    var container = document.getElementById('recherche-resultats');
    if (!container) return;

    if (results.length === 0) {
      container.innerHTML = '<p style="padding:12px 16px;margin:0;color:#888">Aucun résultat.</p>';
      container.style.display = 'block';
      return;
    }

    var html = '<div style="padding:4px 16px;font-size:0.8rem;color:#888;margin:0">' + results.length + ' résultat(s)</div><ul style="list-style:none;margin:0;padding:0">';
    var count = 0;
    for (var i = 0; i < results.length && i < 20; i++) {
      var doc = docById[String(results[i].ref)];
      if (!doc) continue;
      count++;
      html += '<li style="padding:8px 16px;border-bottom:1px solid #f0ede4">'
        + '<a href="' + doc.url + '" style="display:block;font-weight:600;color:#1f5fa8;text-decoration:none;font-size:0.92rem">' + esc(doc.title) + '</a>'
        + '</li>';
    }
    html += '</ul>';
    if (results.length > 20) {
      html += '<div style="padding:4px 16px;font-size:0.8rem;color:#888;margin:0">… et ' + (results.length - 20) + ' autre(s).</div>';
    }
    if (count === 0) {
      html = '<p style="padding:12px 16px;margin:0;color:#b02a2a">Erreur : ' + results.length + ' résultats mais 0 document trouvé. refs: ' + results.slice(0,5).map(function(r){return r.ref;}).join(', ') + '</p>';
    }
    container.innerHTML = html;
    container.style.display = 'block';
  }

  function init() {
    var input = document.getElementById('recherche-input');
    if (!input) return;

    var timer;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      var q = input.value;
      timer = setTimeout(function () {
        loadIndex(function () {
          if (!q.trim()) {
            document.getElementById('recherche-resultats').style.display = 'none';
            return;
          }
          displayResults(index.search(q));
        });
      }, 200);
    });

    document.addEventListener('click', function (e) {
      var c = document.getElementById('recherche-resultats');
      var w = document.getElementById('recherche-wrapper');
      if (c && w && !w.contains(e.target)) c.style.display = 'none';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
