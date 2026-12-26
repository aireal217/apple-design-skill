// Run with: node --test scripts/export-tokens.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseColor, themeVars } from './contrast.mjs';
import { extractTokens, toCss, toDtcg } from './export-tokens.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const css = await readFile(path.join(root, 'assets/apple-style.css'), 'utf8');

const near = (actual, expected) => Math.abs(actual - expected) < 1e-6;
const closeComponents = (actual, expected) =>
  actual.length === expected.length && actual.every((value, i) => near(value, expected[i]));

test('extractTokens reads every custom property in light and dark mode', () => {
  const { light, dark } = extractTokens(css);
  const original = themeVars(css).light;
  const expected = Object.keys(original).filter((name) => name.startsWith('--')).sort();
  assert.deepEqual(Object.keys(light).sort(), expected);
  assert.equal(light['--bg'], '#ffffff');
  assert.equal(dark['--bg'], '#000000');
  assert.equal(light['--accent'], '#007aff');
  assert.equal(dark['--accent'], '#0a84ff');
  assert.equal(light['--space-4'], '16px');
  assert.equal(light['--text-body'], '1.0625rem');
  assert.equal(light['--dur-base'], '0.35s');
});

test('toDtcg emits typed color, dimension, duration, Bezier, and font-family tokens', () => {
  const doc = toDtcg(css);
  assert.equal(doc.$schema, 'https://design-tokens.org/schema.json');
  assert.match(doc.$description, /references\/tokens\.md/);

  const bg = doc.color.bg;
  assert.equal(bg.$type, 'color');
  assert.deepEqual(bg.$value, {
    colorSpace: 'srgb',
    components: [1, 1, 1],
    alpha: 1,
    hex: '#ffffff',
  });
  const bgExt = bg.$extensions['ai.aireal.apple-design'];
  assert.equal(bgExt.cssVariable, '--bg');
  assert.equal(bgExt.darkCssValue, '#000000');
  assert.deepEqual(bgExt.dark, {
    colorSpace: 'srgb',
    components: [0, 0, 0],
    alpha: 1,
    hex: '#000000',
  });

  const label2 = doc.color['label-2'];
  const expectedLight = parseColor('rgba(60, 60, 67, 0.73)');
  assert.ok(
    closeComponents(label2.$value.components, [
      expectedLight.r / 255,
      expectedLight.g / 255,
      expectedLight.b / 255,
    ]),
  );
  assert.equal(label2.$value.alpha, 0.73);
  assert.equal(label2.$extensions['ai.aireal.apple-design'].dark.alpha, 0.6);

  assert.deepEqual(doc.spacing['4'], {
    $type: 'dimension',
    $value: { value: 16, unit: 'px' },
    $description: 'CSS custom property --space-4',
    $extensions: {
      'ai.aireal.apple-design': {
        cssVariable: '--space-4',
        cssValue: '16px',
        sourceClass: 'See references/tokens.md',
      },
    },
  });
  assert.deepEqual(doc.spacing['1'].$value, { value: 4, unit: 'px' });
  assert.deepEqual(doc.typography.body.$value, { value: 1.0625, unit: 'rem' });
  assert.deepEqual(doc.radius.pill.$value, { value: 999, unit: 'px' });
  assert.deepEqual(doc.font.sans.$value, [
    '-apple-system',
    'BlinkMacSystemFont',
    'SF Pro Text',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'sans-serif',
  ]);
  assert.deepEqual(doc.motion['ease-sheet'].$value, [0.32, 0.72, 0, 1]);
  assert.deepEqual(doc.motion['duration-base'].$value, { value: 350, unit: 'ms' });
});

test('every stylesheet custom property appears once in the DTCG export', () => {
  const doc = toDtcg(css);
  const variables = [];
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Object.hasOwn(node, '$value')) {
      variables.push(node.$extensions['ai.aireal.apple-design'].cssVariable);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (!key.startsWith('$')) walk(value);
    }
  };
  walk(doc);
  assert.deepEqual(
    variables.sort(),
    Object.keys(extractTokens(css).light).sort(),
  );
  assert.equal(new Set(variables).size, variables.length);
});

test('toCss round-trips every light and dark custom property', () => {
  const exported = toCss(css);
  const original = extractTokens(css);
  const roundTrip = extractTokens(exported);
  assert.deepEqual(roundTrip, original);
  assert.match(exported, /@media \(prefers-color-scheme: dark\)/);
  assert.match(exported, /:root\[data-theme="dark"\]/);
});

test('the command writes DTCG JSON and prints CSS', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'export-tokens-'));
  const out = path.join(dir, 'tokens.json');
  const script = path.join(root, 'scripts/export-tokens.mjs');
  try {
    const write = spawnSync(
      process.execPath,
      [script, 'assets/apple-style.css', '--format', 'dtcg', '--out', out],
      { cwd: root, encoding: 'utf8' },
    );
    assert.equal(write.status, 0, write.stderr);
    const parsed = JSON.parse(await readFile(out, 'utf8'));
    assert.equal(parsed.color['accent-text'].$type, 'color');

    const print = spawnSync(process.execPath, [script, '--format', 'css'], {
      cwd: root,
      encoding: 'utf8',
    });
    assert.equal(print.status, 0, print.stderr);
    assert.match(print.stdout, /^\/\* Generated from assets\/apple-style\.css/);
    assert.match(print.stdout, /--text-body: 1\.0625rem;/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

