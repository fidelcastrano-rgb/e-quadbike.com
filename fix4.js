const fs = require('fs');

const catPath = './app/categories/[slug]/page.tsx';
let catContent = fs.readFileSync(catPath, 'utf8');

catContent = catContent.replace('  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug];\n\n\n];\n\n  if (!categoryInfo) {', '  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug];\n\n  if (!categoryInfo) {');

fs.writeFileSync(catPath, catContent, 'utf8');
