const fs = require('fs');

function fixCat() {
  const file = './app/categories/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace('];\n\n  if (!categoryInfo) {', '  if (!categoryInfo) {');
  fs.writeFileSync(file, content, 'utf8');
}

function fixShop() {
  const file = './app/shop/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace('  };\n,\n    \'happyrun-electric-dirt-bike-g300-pro\': {', '  },\n    \'happyrun-electric-dirt-bike-g300-pro\': {');
  fs.writeFileSync(file, content, 'utf8');
}

fixCat();
fixShop();

