const fs = require('fs');

const file = './app/categories/[slug]/page.tsx';
let content = fs.readFileSync(file, 'utf8');

// Find where it breaks
const badBlockStart = content.indexOf(`    id: '25',`);
const badBlockEnd = content.indexOf(`  },
];`, badBlockStart) + 4;

if (badBlockStart > -1) {
  content = content.substring(0, badBlockStart) + content.substring(badBlockEnd);
  // Remove trailing commas that might have been left over
  
}
fs.writeFileSync(file, content, 'utf8');

