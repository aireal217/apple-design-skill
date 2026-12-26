#!/usr/bin/env node
/**
 * export-tokens.mjs - W3C DTCG-shaped and CSS exports for the web token stylesheet.
 *
 * Usage:
 *   node scripts/export-tokens.mjs [stylesheet.css] [--format dtcg|css] [--out <file>]
 *
 * Defaults to assets/apple-style.css and dtcg output on standard output. No dependencies.
 * The stylesheet remains the source of truth; references/tokens.md remains the authority for
 * each value's source class and check date.
 */

import { realpathSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseColor, themeVars } from './contrast.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_STYLESHEET = path.join(ROOT, 'assets/apple-style.css');
const EXTENSION = 'ai.aireal.apple-design';
const DTCG_SCHEMA = 'https://design-tokens.org/schema.json';
const GENERATED_NOTICE = 'Generated from assets/apple-style.css. Apple HIG and references/tokens.md remain authoritative.';

/** Custom properties for light and dark mode, with dark already merged over light. */
export function extractTokens(css) {
  const vars = themeVars(css);
  const onlyCustom = (map) => Object.fromEntries(Object.entries(map).filter(([name]) => name.startsWith('--')));
  return { light: onlyCustom(vars.light), dark: onlyCustom(vars.dark) };
}

function round(value, places = 6) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

function channelHex(value) {
  return Math.round(value).toString(16).padStart(2, '0');
}

function colorValue(input) {
  const c = parseColor(input);
  return {
    colorSpace: 'srgb',
    components: [round(c.r / 255), round(c.g / 255), round(c.b / 255)],
    alpha: round(c.a),
    hex: `#${channelHex(c.r)}${channelHex(c.g)}${channelHex(c.b)}`,
  };
}

function dimensionValue(input) {
  const match = String(input).trim().match(/^(-?(?:\d+\.?\d*|\.\d+))(px|rem|em)$/i);
  if (!match) return null;
  return { value: Number(match[1]), unit: match[2].toLowerCase() };
}

function durationValue(input) {
  const match = String(input).trim().match(/^(-?(?:\d+\.?\d*|\.\d+))(ms|s)$/i);
  if (!match) return null;
  const amount = Number(match[1]);
  return { value: round(match[2].toLowerCase() === 's' ? amount * 1000 : amount, 6), unit: 'ms' };
}

function bezierValue(input) {
  const match = String(input).trim().match(/^cubic-bezier\(([^)]+)\)$/i);
  if (!match) return null;
  const values = match[1].split(',').map((part) => Number(part.trim()));
  return values.length === 4 && values.every(Number.isFinite) ? values : null;
}

function fontFamilyValue(input) {
  return String(input)
    .split(',')
    .map((part) => part.trim().replace(/^(['"])(.*)\1$/, '$2'))
    .filter(Boolean);
}

function descriptor(name, raw) {
  const cssVariable = name;
  const tail = name.slice(2);
  if (/^(?:#|rgba?\()/i.test(raw)) {
    return { group: 'color', name: tail, type: 'color', value: colorValue(raw), cssVariable };
  }
  if (name === '--font' || name.startsWith('--font-')) {
    const key = name === '--font' ? 'sans' : name.slice('--font-'.length);
    return { group: 'font', name: key, type: 'fontFamily', value: fontFamilyValue(raw), cssVariable };
  }
  if (name.startsWith('--space-')) {
    const value = dimensionValue(raw);
    if (value) return { group: 'spacing', name: name.slice('--space-'.length), type: 'dimension', value, cssVariable };
  }
  if (name.startsWith('--radius-')) {
    const value = dimensionValue(raw);
    if (value) return { group: 'radius', name: name.slice('--radius-'.length), type: 'dimension', value, cssVariable };
  }
  if (name.startsWith('--text-')) {
    const value = dimensionValue(raw);
    if (value) return { group: 'typography', name: name.slice('--text-'.length), type: 'dimension', value, cssVariable };
  }
  if (name.startsWith('--dur-')) {
    const value = durationValue(raw);
    if (value) return { group: 'motion', name: `duration-${name.slice('--dur-'.length)}`, type: 'duration', value, cssVariable };
  }
  if (name.startsWith('--ease-')) {
    const value = bezierValue(raw);
    if (value) return { group: 'motion', name: `ease-${name.slice('--ease-'.length)}`, type: 'cubicBezier', value, cssVariable };
  }
  return { group: 'other', name: tail, type: 'string', value: raw, cssVariable };
}

/** Build a DTCG-shaped JSON object. Dark values live in the skill extension so light stays the base value. */
export function toDtcg(css) {
  const { light, dark } = extractTokens(css);
  const doc = {
    $schema: DTCG_SCHEMA,
    $description:
      'Apple-style web tokens exported from assets/apple-style.css. Apple HIG and references/tokens.md remain authoritative; consult tokens.md for each value source class and check date.',
    $extensions: {
      [EXTENSION]: {
        source: 'assets/apple-style.css',
        provenance: 'references/tokens.md',
        modes: ['light', 'dark'],
        themePreviewAttribute: 'data-theme',
      },
    },
  };

  for (const [name, raw] of Object.entries(light)) {
    const item = descriptor(name, raw);
    if (!doc[item.group]) doc[item.group] = {};
    const extension = {
      cssVariable: item.cssVariable,
      cssValue: raw,
      sourceClass: 'See references/tokens.md',
    };
    if (dark[name] !== undefined && dark[name] !== raw) {
      const darkItem = descriptor(name, dark[name]);
      extension.darkCssValue = dark[name];
      extension.dark = darkItem.value;
    }
    doc[item.group][item.name] = {
      $type: item.type,
      $value: item.value,
      $description: `CSS custom property ${name}`,
      $extensions: { [EXTENSION]: extension },
    };
  }

  return doc;
}

/** Build a compact, deterministic CSS file with light, automatic dark, and manual preview dark blocks. */
export function toCss(css) {
  const { light, dark } = extractTokens(css);
  const darkEntries = Object.entries(light).filter(([name, value]) => dark[name] !== value);
  const lines = [':root {', '  color-scheme: light dark;'];
  for (const [name, value] of Object.entries(light)) lines.push(`  ${name}: ${value};`);
  lines.push('}', '', '@media (prefers-color-scheme: dark) {', '  :root:not([data-theme="light"]) {');
  for (const [name] of darkEntries) lines.push(`    ${name}: ${dark[name]};`);
  lines.push('  }', '}', '', ':root[data-theme="dark"] {');
  for (const [name] of darkEntries) lines.push(`  ${name}: ${dark[name]};`);
  lines.push('}', '');
  return `/* ${GENERATED_NOTICE} */\n\n${lines.join('\n')}`;
}

function parseArgs(argv) {
  const opts = { positional: [], format: 'dtcg', out: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--format' || arg === '--out') {
      const value = argv[i + 1];
      if (!value) throw new Error(`Missing value for ${arg}.`);
      if (arg === '--format') opts.format = value;
      else opts.out = value;
      i += 1;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      opts.positional.push(arg);
    }
  }
  if (opts.positional.length > 1) throw new Error('Use at most one stylesheet path.');
  if (!['dtcg', 'css'].includes(opts.format)) throw new Error('--format must be dtcg or css.');
  return opts;
}

const USAGE = 'Usage: node scripts/export-tokens.mjs [stylesheet.css] [--format dtcg|css] [--out <file>]';

async function main(argv) {
  const opts = parseArgs(argv);
  if (opts.help) {
    console.log(USAGE);
    return;
  }
  const input = opts.positional.length ? path.resolve(opts.positional[0]) : DEFAULT_STYLESHEET;
  const css = await readFile(input, 'utf8');
  const output = opts.format === 'css' ? toCss(css) : `${JSON.stringify(toDtcg(css), null, 2)}\n`;
  if (opts.out) {
    await writeFile(path.resolve(opts.out), output);
    console.log(`Wrote ${opts.format.toUpperCase()} tokens to ${opts.out}.`);
  } else {
    process.stdout.write(output);
  }
}

function isMain() {
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isMain()) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(err.message);
    console.error(USAGE);
    process.exitCode = 1;
  });
}

