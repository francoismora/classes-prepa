#!/usr/bin/env node
/**
 * Génère l'index de recherche Lunr.js à partir des fichiers .md de docs/cours/.
 * Usage : node docs/assets/js/build-search-index.js
 * Produit : docs/assets/js/search-index.json
 */

const fs = require('fs');
const path = require('path');

const DOCS_DIR = path.join(__dirname, '..', '..');
const COURS_DIR = path.join(DOCS_DIR, 'cours');
const OUTPUT_FILE = path.join(__dirname, 'search-index.json');

function stripFrontMatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return { frontMatter: {}, body: content };
  const fmText = match[1];
  const body = content.slice(match[0].length);
  const frontMatter = {};
  fmText.split('\n').forEach(line => {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) {
      let val = m[2].trim();
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      frontMatter[m[1]] = val;
    }
  });
  return { frontMatter, body };
}

function stripMarkdown(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')          // blocs de code
    .replace(/`[^`]*`/g, ' ')                  // code inline
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')     // images
    .replace(/\[[^\]]*\]\([^)]*\)/g, '$1')     // liens -> texte
    .replace(/<[^>]+>/g, ' ')                  // HTML
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')         // maths display
    .replace(/\$[^$]*\$/g, ' ')                // maths inline
    .replace(/^#{1,6}\s+/gm, '')               // titres
    .replace(/\*\*([^*]+)\*\*/g, '$1')         // gras
    .replace(/\*([^*]+)\*/g, '$1')             // italique
    .replace(/[|_\-]{3,}/g, ' ')               // séparateurs
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function collectMarkdownFiles(dir) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(full));
    } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
      files.push(full);
    }
  }
  return files;
}

function main() {
  const files = collectMarkdownFiles(COURS_DIR);
  const documents = [];

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const { frontMatter, body } = stripFrontMatter(content);

    if (!frontMatter.title) continue;

    // Construire l'URL relative
    const relative = path.relative(DOCS_DIR, file).replace(/\.md$/, '').replace(/\\/g, '/');
    const url = '/classes-prepa/' + relative + '/';

    const plainText = stripMarkdown(body);

    documents.push({
      id: documents.length + 1,
      title: frontMatter.title,
      matiere: frontMatter.matiere || '',
      niveau: frontMatter.niveau || '',
      partie: frontMatter.partie || '',
      numero: frontMatter.numero || '',
      url: url,
      content: plainText
    });
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(documents, null, 2), 'utf8');
  console.log(`Index généré : ${documents.length} documents → ${OUTPUT_FILE}`);
}

main();
