const fs = require('fs');

function fixShopPage() {
  const file = './app/shop/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace('  };\n,\n    \'happyrun-electric-dirt-bike-g300-pro\':', '    \'happyrun-electric-dirt-bike-g300-pro\':');
  fs.writeFileSync(file, content, 'utf8');
}

function fixCategoriesPage() {
  const file = './app/categories/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  // It replaced something wrong in the category page.
  content = content.replace('  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug  {', '  const categoryInfo = (CATEGORY_MAP as any)[resolvedParams.slug];\n');
  fs.writeFileSync(file, content, 'utf8');
}

fixShopPage();
fixCategoriesPage();
