/**
 * Generates app/tailwind.css using Tailwind v4 compiler
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const turbopackPkg = require.resolve('@tailwindcss/turbopack', { paths: [root] });
const nodePkg = require.resolve('@tailwindcss/node', { paths: [turbopackPkg] });
const oxidePkg = require.resolve('@tailwindcss/oxide', { paths: [turbopackPkg] });

const { compile } = require(nodePkg);
const { Scanner } = require(oxidePkg);

async function buildCss() {
  const globalsCssPath = path.join(root, 'app', 'globals.css');
  const tailwindCssPath = path.join(root, 'app', 'tailwind.css');

  const css = fs.readFileSync(globalsCssPath, 'utf8');
  const compiled = await compile(css, {
    base: root,
    from: globalsCssPath,
    onDependency: () => {},
  });

  const scanner = new Scanner({
    sources: [{ base: root, pattern: '**/*.{ts,tsx,js,jsx}', negated: false }],
  });

  const candidates = scanner.scan();
  const output = compiled.build([...candidates]);

  fs.writeFileSync(tailwindCssPath, output, 'utf8');
  console.log(`[build-tailwind] Generated ${tailwindCssPath} (${output.length} bytes, ${candidates.length} candidate classes)`);
}

buildCss().catch((err) => {
  console.error('[build-tailwind] Error:', err);
  process.exit(1);
});

