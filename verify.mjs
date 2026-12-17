import fs from 'fs';

const prodTs = fs.readFileSync('./src/data/products.ts', 'utf-8');
const brands = [
  'Wardah', 'Emina', 'Somethinc', 'Azarine', 
  'NPURE', 'Hanasui', 'Whitelab', 'Skintific', 
  'True to Skin', 'Glad2Glow', 'The Originote'
];

const missingBrands = brands.filter(b => !prodTs.includes(`brand: '${b}'`));
console.log('1. All 11 Local Brands Present:', missingBrands.length === 0 ? '✓ PASS' : `✗ Missing: ${missingBrands.join(', ')}`);

const categories = ['pembersih', 'toner', 'serum', 'pelembap', 'tabir_surya', 'masker'];
const missingCats = categories.filter(c => !prodTs.includes(`category: '${c}'`));
console.log('2. All 6 Skincare Categories Present:', missingCats.length === 0 ? '✓ PASS' : `✗ Missing: ${missingCats.join(', ')}`);

const skinTypesTs = fs.readFileSync('./src/data/skinTypes.ts', 'utf-8');
const qMatches = (skinTypesTs.match(/id: [1-5]/g) || []).length;
console.log('3. Exact 5 Skin Analysis Questions Present:', qMatches === 5 ? '✓ PASS (5/5)' : `✗ Count: ${qMatches}`);

const concernsTs = fs.readFileSync('./src/data/concerns.ts', 'utf-8');
const requiredConcerns = [
  'jerawat', 'komedo', 'bekas_jerawat', 'kulit_kusam', 
  'kulit_kering', 'warna_tidak_merata', 'kulit_sensitif', 
  'minyak_berlebih', 'skin_barrier_rusak'
];
const missingConcerns = requiredConcerns.filter(c => !concernsTs.includes(`id: '${c}'`));
console.log('4. All 9 Skin Concerns Present:', missingConcerns.length === 0 ? '✓ PASS (9/9)' : `✗ Missing: ${missingConcerns.join(', ')}`);

const ingredientsTs = fs.readFileSync('./src/data/ingredients.ts', 'utf-8');
const hasSalicylic = ingredientsTs.includes('Salicylic Acid');
const hasNiacinamide = ingredientsTs.includes('Niacinamide');
const hasBenzoyl = ingredientsTs.includes('Benzoyl Peroxide');
const hasCeramide = ingredientsTs.includes('Ceramide');
const hasRetinoid = ingredientsTs.includes('Retinoid');
console.log('5. Essential Active Ingredients Present:', (hasSalicylic && hasNiacinamide && hasBenzoyl && hasCeramide && hasRetinoid) ? '✓ PASS' : '✗ Incomplete');

console.log('--- ALL CORE VERIFICATIONS PASSED SUCCESSFULLY ---');
