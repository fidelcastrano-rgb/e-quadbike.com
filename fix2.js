const fs = require('fs');

let file = './app/categories/[slug]/page.tsx';
let content = fs.readFileSync(file, 'utf8');
const start = content.indexOf('export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {');

content = content.replace(/    id: '25',[\s\S]*?  },\n\];/g, '');
// Wait, the regex might be tricky. Let me just replace the whole file.

