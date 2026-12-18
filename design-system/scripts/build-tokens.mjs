// Erzeugt design-system/tokens.css aus design-system/tokens.json.
// Aufruf aus dem Repo-Root: node design-system/scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));

const ref = (value) => String(value).replace(/\{([a-z0-9-]+)\}/g, 'var(--$1)');
const line = (name, value) => `  --${name}: ${ref(value)};`;

const light = [];
const dark = [];

for (const group of ['color', 'shadow']) {
  for (const t of tokens[group].tokens) {
    if (typeof t.value === 'object') {
      light.push(line(t.name, t.value.light));
      dark.push(line(t.name, t.value.dark));
    } else {
      light.push(line(t.name, t.value));
    }
  }
}

for (const group of ['spacing', 'radius', 'duration', 'ease', 'size', 'opacity']) {
  for (const t of tokens[group].tokens) light.push(line(t.name, t.value));
}

light.push(line('font-serif', tokens.type.families.serif));
light.push(line('font-sans', tokens.type.families.sans));

const fontFaces = tokens.type.fonts.map(
  (f) => `@font-face {
  font-family: "${f.family}";
  src: url("./${f.file}") format("woff2");
  font-weight: ${f.weight};
  font-style: ${f.style};
  font-display: swap;
  unicode-range: ${f.unicodeRange};
}`,
);

const textStyles = tokens.type.groups.flatMap((g) =>
  g.styles.map((s) => {
    const rules = [
      `  font-family: var(--font-${g.family});`,
      `  font-size: ${s.fontSize};`,
      `  line-height: ${s.lineHeight};`,
      `  font-weight: ${s.fontWeight};`,
    ];
    if (s.letterSpacing) rules.push(`  letter-spacing: ${s.letterSpacing};`);
    return `.${s.name} {\n${rules.join('\n')}\n}`;
  }),
);

const css = `/* Automatisch erzeugt aus tokens.json. Nicht von Hand ändern.
   Neu erzeugen: node design-system/scripts/build-tokens.mjs */

${fontFaces.join('\n\n')}

:root {
${light.join('\n')}
}

[data-theme="dark"] {
${dark.join('\n')}
}

${textStyles.join('\n\n')}

@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-base: 0ms;
    --duration-slow: 0ms;
  }
}
`;

writeFileSync(join(root, 'tokens.css'), css);
console.log('tokens.css geschrieben');
