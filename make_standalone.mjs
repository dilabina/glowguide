import fs from 'fs';
import path from 'path';

const distHtml = fs.readFileSync('./dist/index.html', 'utf-8');
const assetsDir = './dist/assets';
const files = fs.readdirSync(assetsDir);

const cssFile = files.find(f => f.endsWith('.css'));
const jsFile = files.find(f => f.endsWith('.js'));

if (cssFile && jsFile) {
  const css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf-8');
  const js = fs.readFileSync(path.join(assetsDir, jsFile), 'utf-8');

  let standalone = distHtml;
  // Replace css link with inline style
  standalone = standalone.replace(/<link rel="stylesheet"[^>]*>/i, `<style>\n${css}\n</style>`);
  // Replace module script with standard script tag
  standalone = standalone.replace(/<script type="module"[^>]*><\/script>/i, `<script type="text/javascript">\n${js.replace(/<\/script>/g, '<\\/script>')}\n</script>`);

  fs.writeFileSync('./glowguide-offline.html', standalone, 'utf-8');
  fs.writeFileSync('C:/Users/YOGA/Desktop/GLOWGUIDE_Aplikasi_Offline.html', standalone, 'utf-8');
  console.log('✓ Successfully created glowguide-offline.html and copied to Desktop!');
}
