const fs = require('fs');

const shopPath = './app/shop/[slug]/page.tsx';
let shopContent = fs.readFileSync(shopPath, 'utf8');
shopContent = shopContent.replace('    }\n  },\n    \'happyrun-electric-dirt-bike-g300-pro\':', '    },\n    \'happyrun-electric-dirt-bike-g300-pro\':');
fs.writeFileSync(shopPath, shopContent, 'utf8');

