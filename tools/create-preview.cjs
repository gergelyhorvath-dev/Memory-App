// Generates a self-contained offline preview from this project's source files.
// This helper is not needed by Vite. Its small SCSS subset supports only variables.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
let css = read('src/styles.scss');
const vars = {};
css = css.replace(/^\$([\w-]+):\s*([^;]+);\s*$/gm, (_, key, value) => { vars[key] = value; return ''; });
css = css.replace(/^\s*\/\/.*$/gm, '').replace(/#\{\$([\w-]+)\}|\$([\w-]+)/g, (_, a, b) => {
  const key = a || b;
  if (!(key in vars)) throw new Error('Unsupported SCSS variable: ' + key);
  return vars[key];
});
const js = ['game', 'themes', 'main'].map((name) => {
  const result = ts.transpileModule(read('src/' + name + '.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
  return result.replace(/^import .*;\s*$/gm, '').replace(/^export \{\};\s*$/gm, '').replace(/^export /gm, '');
}).join('\n');
const offlineJs = js.replace(/\.\/assets\//g, './public/assets/');
const html = read('index.html').replace('</head>', '<style>\n' + css + '\n</style>\n</head>').replace('<script type="module" src="/src/main.ts"></script>', '<script>\n' + offlineJs.replace(/<\/script/gi, '<\\/script') + '\n</script>');
fs.writeFileSync(path.join(root, 'VORSCHAU.html'), html);
