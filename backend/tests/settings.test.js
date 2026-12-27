const test = require('node:test');
const assert = require('node:assert');
const { sanitize, DEFAULTS } = require('../src/utils/settings');

const COLORS = { ivory: '#f7f3ec', surface: '#EFE8DB', ink: '#26241F', forest: '#41523C', forestDark: '#2E3A2A', brass: '#A8824F', clay: '#B5714B', line: '#DCD3C2' };

test('thème : couleurs valides acceptées et normalisées', () => {
  const { values } = sanitize({ theme: { preset: 'custom', colors: COLORS } });
  assert.strictEqual(values.theme.colors.ivory, '#F7F3EC');
  assert.strictEqual(values.theme.preset, 'custom');
});

test('thème : couleur invalide ou injection refusée', () => {
  assert.throws(() => sanitize({ theme: { preset: 'x', colors: { ...COLORS, ink: 'red' } } }), /couleur/i);
  assert.throws(() => sanitize({ theme: { preset: 'x', colors: { ...COLORS, ink: '#000;}body{display:none' } } }), /couleur/i);
  assert.throws(() => sanitize({ theme: { preset: '<script>', colors: null } }), /Thème invalide/);
});

test('thème par défaut : aucune couleur personnalisée', () => {
  assert.strictEqual(DEFAULTS.theme.colors, null);
  assert.strictEqual(sanitize({ theme: { preset: 'foret', colors: null } }).values.theme.colors, null);
});

test('logo : seules les URL sûres sont gardées', () => {
  const base = { name: 'Alwen' };
  assert.strictEqual(sanitize({ store: { ...base, logo_url: '/uploads/logo.webp' } }).values.store.logo_url, '/uploads/logo.webp');
  assert.strictEqual(sanitize({ store: { ...base, logo_url: 'javascript:alert(1)' } }).values.store.logo_url, '');
  assert.strictEqual(sanitize({ store: { ...base } }).values.store.show_name, true);
  assert.strictEqual(sanitize({ store: { ...base, show_name: false } }).values.store.show_name, false);
});

test('forme de l\'image, animations et bandeau : seules les valeurs prévues sont acceptées', () => {
  const { values } = sanitize({
    hero: { title: 'Bienvenue', image_shape: 'galet' },
    announcement: { enabled: true, text: 'Livraison offerte | Nouveautés', animation: 'alternance' },
    effects: { level: 'dynamiques' },
  });
  assert.strictEqual(values.hero.image_shape, 'galet');
  assert.strictEqual(values.announcement.animation, 'alternance');
  assert.strictEqual(values.effects.level, 'dynamiques');

  const bad = sanitize({
    hero: { title: 'Bienvenue', image_shape: '<script>' },
    announcement: { enabled: true, text: 'x', animation: 'explosion' },
    effects: { level: 'max' },
  }).values;
  assert.strictEqual(bad.hero.image_shape, 'arche');
  assert.strictEqual(bad.announcement.animation, 'defilement');
  assert.strictEqual(bad.effects.level, 'douces');
});
