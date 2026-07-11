const fs = require('fs');
const file = './app/shop/[slug]/page.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace('  };\n,\n    \'happyrun-electric-dirt-bike-g300-pro', '  },\n    \'happyrun-electric-dirt-bike-g300-pro');
content = content.replace('  };,\n    \'happyrun-electric-dirt-bike-g300-pro', '  },\n    \'happyrun-electric-dirt-bike-g300-pro');
fs.writeFileSync(file, content, 'utf8');
