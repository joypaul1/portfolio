import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync('dist/index.html', 'utf8');
const content = JSON.parse(readFileSync('content.json', 'utf8'));

test('shows visible projects and hides the others', () => {
  for (const project of content.projects.items) {
    assert.equal(html.includes(`<h3>${project.name}</h3>`), project.show, project.name);
  }
});

test('has no empty values, internal addresses or phone numbers', () => {
  assert.doesNotMatch(html, /undefined|\[object/);
  assert.doesNotMatch(html, /\b\d{1,3}(\.\d{1,3}){3}\b|\+880/);
});

test('every menu link has a section', () => {
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
});

test('styles, scripts and pictures use paths that also work when the file is opened directly', () => {
  const files = [...html.matchAll(/(?:src|href)="(?!https:|mailto:|#)([^"]+)"/g)].map(([, path]) => path);
  assert.ok(files.length > 4);
  for (const path of files) {
    assert.ok(!path.startsWith('/'), path);
    assert.ok(existsSync(`dist/${path}`), path);
  }
});
