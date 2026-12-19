// Sinh tokens.css từ tokens.json. Chạy: node design-tokens/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('tokens.json', import.meta.url), 'utf8'));
const PREFIX = '--hq-';
const slug = (s) => s.toLowerCase().replace(/%/g, '').replace(/(\d)px$/, '$1').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Trải cây JSON thành danh sách phẳng: "semantic.text.primary" -> token
const flat = new Map();
(function walk(node, path) {
  if ('$value' in node) return flat.set(path.join('.'), node);
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, [...path, k]);
})(tokens, []);

const aliasOf = (v) => (typeof v === 'string' && v.match(/^\{(.+)\}$/)?.[1]) || null;
const get = (path) => flat.get(path) ?? fail(`Không tìm thấy token "${path}"`);
const resolve = (path) => { const v = get(path).$value; const a = aliasOf(v); return a ? resolve(a) : v; };
function fail(msg) { throw new Error(msg); }

// Tên biến CSS bỏ tên bộ ở đầu: semantic.text.primary -> --hq-text-primary
const cssName = (path) => PREFIX + path.split('.').slice(1).map(slug).join('-');

const out = { palette: [], dimension: [], typography: [], semantic: [] };
const modes = { warm: [], dark: [] };
const classes = [];
const seen = new Map();

for (const [path, t] of flat) {
  const set = path.split('.')[0];
  const alias = aliasOf(t.$value);
  if (alias) get(alias);

  const checkMix = (t) => { const mix = t.$extensions?.mix; if (!mix) return;
    const a = typeof mix.opacity === 'number' ? mix.opacity : resolve(aliasOf(mix.opacity));
    const want = resolve(aliasOf(mix.color)) + Math.round(a * 255).toString(16).padStart(2, '0');
    if (want !== t.$value) fail(`${path}: $value là ${t.$value} nhưng màu gốc + opacity ra ${want}`);
  };
  checkMix(t);
  for (const [mode, list] of Object.entries(modes)) {
    const d = t.$extensions?.modes?.[mode];
    if (!d) continue;
    checkMix(d); const da = aliasOf(d.$value); if (da) get(da);
    list.push(`  ${cssName(path)}: ${da ? `var(${cssName(da)})` : d.$value};`);
  }

  if (set === 'text-style') {
    const v = t.$value;
    const family = v.fontFamily.map((f) => (/[ ]/.test(f) ? `"${f}"` : f)).join(', ');
    classes.push(`.hq-${path.split('.').slice(1).map(slug).join('-')} { font: ${v.fontWeight} ${v.fontSize}/${v.lineHeight} ${family}; letter-spacing: ${v.letterSpacing}; }`);
    continue;
  }
  if (set === 'effect') {
    const v = t.$value;
    const shadow = v.shadows.map((s) => `${s.inset ? 'inset ' : ''}${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${s.color}`).join(', ');
    // Figma ghi bán kính blur nền gấp đôi giá trị blur() của CSS
    const blur = v.backgroundBlur ? ` backdrop-filter: blur(${parseFloat(v.backgroundBlur) / 2}px);` : '';
    classes.push(`.hq-effect-${slug(path.split('.')[1])} {${shadow ? ` box-shadow: ${shadow};` : ''}${blur} }`);
    continue;
  }

  const name = cssName(path);
  if (seen.has(name)) fail(`Trùng tên ${name}: ${seen.get(name)} và ${path}`);
  seen.set(name, path);
  const value = alias ? `var(${cssName(alias)})` : Array.isArray(t.$value) ? t.$value.map((f) => (/ /.test(f) ? `"${f}"` : f)).join(', ') : t.$value;
  out[set].push(`  ${name}: ${value};`);
}

const css = `/* Tự sinh từ tokens.json bằng build.mjs. Đừng sửa tay. */\n:root {\n`
  + Object.entries(out).map(([set, l]) => `  /* ${set} */\n${l.join('\n')}`).join('\n\n')
  + `\n}\n\n`
  + Object.entries(modes).map(([m, l]) => `/* Mode ${m}: đặt data-theme="${m}" trên <html> */\n[data-theme="${m}"] {\n${l.join('\n')}\n}`).join('\n\n')
  + `\n\n/* text-style, effect */\n${classes.join('\n')}\n`;
writeFileSync(new URL('tokens.css', import.meta.url), css);
console.log(`tokens.css: ${seen.size} biến, ${modes.warm.length} biến mode warm, ${modes.dark.length} biến mode dark, ${classes.length} class`);
