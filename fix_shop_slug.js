const fs = require('fs');

const file = './app/shop/[slug]/page.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('    },\n  return (products as any)[slug] || null;', '    }\n  };\n  return (products as any)[slug] || null;');
fs.writeFileSync(file, content, 'utf8');
