import fs from 'fs';
import path from 'path';
import vm from 'vm';

const distDir = 'C:/Users/YOGA/.gemini/antigravity/scratch/glowguide/dist';
const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Find asset files dynamically
const assets = fs.readdirSync(path.join(distDir, 'assets'));
const jsFile = assets.find(f => f.endsWith('.js'));
const cssFile = assets.find(f => f.endsWith('.css'));

console.log('Found JS:', jsFile);
console.log('Found CSS:', cssFile);

const js = fs.readFileSync(path.join(distDir, 'assets', jsFile), 'utf8');
const css = fs.readFileSync(path.join(distDir, 'assets', cssFile), 'utf8');

// 1. Remove existing <script> tags from head
let cleanHtml = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

// 2. Inline CSS inside <head>
cleanHtml = cleanHtml.replace(/<link rel="stylesheet"[^>]*>/i, () => '<style>\n' + css + '\n</style>');

// 3. Place script at the end of <body> (after <div id="root"></div>)
cleanHtml = cleanHtml.replace('</body>', () => '<script type="text/javascript">\n' + js + '\n</script>\n</body>');

// Verify syntax of the JavaScript
try {
  new vm.Script(js);
  console.log('SUCCESS: Bundled JavaScript has 100% VALID syntax!');
} catch (e) {
  console.error('SYNTAX ERROR:', e);
  process.exit(1);
}

// Write to scratch directory and desktop
const scratchDest = 'C:/Users/YOGA/.gemini/antigravity/scratch/glowguide/GLOWGUIDE_Aplikasi_Offline.html';
const desktopDest = 'C:/Users/YOGA/Desktop/GLOWGUIDE_Aplikasi_Offline.html';

fs.writeFileSync(scratchDest, cleanHtml, 'utf8');
fs.writeFileSync(desktopDest, cleanHtml, 'utf8');
console.log('Saved offline file to:', scratchDest, 'and', desktopDest);
console.log('File size:', (cleanHtml.length / 1024).toFixed(2), 'KB');
