// Builds www/ (Capacitor's webDir) for the native apps: the app from app/ plus the shared files, flattened into one folder.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
let html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
html = html.replace(/(["'])\.\.\//g, '$1');   // ../cloud.js -> cloud.js, since everything sits in one folder here
fs.writeFileSync(path.join(out, 'index.html'), html);
['sign.html', 'dashboard.html'].forEach(f => fs.writeFileSync(path.join(out, f), fs.readFileSync(path.join(root, f), 'utf8').replace(/url\("app\/inter\.woff2"\)/g, 'url("inter.woff2")')));   // the font sits next to them in www/
['cloud.js', 'pdf-lib.min.js', 'AMSA_771.pdf', 'og-image.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'].forEach(f => fs.copyFileSync(path.join(root, f), path.join(out, f)));
fs.copyFileSync(path.join(root, 'app', 'manifest.json'), path.join(out, 'manifest.json'));
['rules.js', 'inter.woff2'].forEach(f => fs.copyFileSync(path.join(root, 'app', f), path.join(out, f)));
console.log('Built www/ for the native app');
