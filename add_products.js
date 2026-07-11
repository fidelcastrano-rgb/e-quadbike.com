const fs = require('fs');

const NEW_PRODUCTS = [
  {
    id: '25',
    title: 'HappyRun 6500W Electric Dirt Bike G300 Pro',
    slug: 'happyrun-electric-dirt-bike-g300-pro',
    price: 1899,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
    images: [
      'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
      'https://www.happyrunsports.com/cdn/shop/files/happyrun-g300pro-electric-dirt-bike_1.jpg?v=1775823505'
    ],
    description: 'The HappyRun G300 Pro is a 6500W peak power electric dirt bike that delivers up to 70 miles of range and a top speed of 50 MPH. Designed for true off-road enthusiasts.',
    specs: [
      { label: 'Peak Power', value: '6500W' },
      { label: 'Range', value: 'Up to 70 Miles' },
      { label: 'Max Load', value: '350 lbs' },
      { label: 'Top Speed', value: '50 MPH' }
    ],
    variants: [
      { name: 'Orange', slug: 'orange', price: 1899, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Orange_400x.jpg?v=1783506718' },
      { name: 'Blue', slug: 'blue', price: 1959, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Blue_400x.jpg?v=1783506718' },
      { name: 'Black', slug: 'black', price: 1959, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black_400x.jpg?v=1783506718' },
      { name: 'Camo', slug: 'camo', price: 1999, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Camo_400x.jpg?v=1783506718' }
    ],
    isNew: true,
  },
  {
    id: '26',
    title: 'HappyRun F18 2.0 Electric Dirt Bike',
    slug: 'happyrun-f18-2-electric-dirt-bike',
    price: 1198.99,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
    images: [
      'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
      'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_2.jpg?v=1780294585'
    ],
    description: 'The F18 2.0 is an extreme 6000W mid-drive electric dirt bike, offering an exhilarating 46 MPH top speed and up to 60 miles of range for teens and adults.',
    specs: [
      { label: 'Power', value: '6000W' },
      { label: 'Range', value: 'Up to 60 Miles' },
      { label: 'Max Load', value: '300 lbs' },
      { label: 'Top Speed', value: '46 MPH' }
    ],
    variants: [
      { name: 'Black', slug: 'black', price: 1198.99, image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f_400x.jpg?v=1782986153' },
      { name: 'Red', slug: 'red', price: 1198.99, image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_2_400x.jpg?v=1780294585' }
    ],
    isNew: true,
  },
  {
    id: '27',
    title: 'HappyRun 4500W Electric Dirt Bike G18 Pro',
    slug: 'happyrun-4500w-electric-dirt-bike-g18-pro',
    price: 1189,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569',
    images: [
      'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569',
      'https://www.happyrunsports.com/cdn/shop/files/G18pro-dirt-bike_16.jpg?v=1775039658'
    ],
    description: 'Conquer the trails with the G18 Pro, featuring a 4500W peak motor, up to 75 miles range, and a top speed of 38 MPH.',
    specs: [
      { label: 'Power', value: '4500W' },
      { label: 'Range', value: 'Up to 75 Miles' },
      { label: 'Max Load', value: '350 lbs' },
      { label: 'Top Speed', value: '38 MPH' }
    ],
    variants: [
      { name: 'Black', slug: 'black', price: 1189, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569' }
    ]
  },
  {
    id: '28',
    title: 'Happyrun Tank G60 Pro Moped Style Offroad Electric Bike',
    slug: 'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire',
    price: 999,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293',
    images: [
      'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293',
      'https://www.happyrunsports.com/cdn/shop/files/product-happyrun-ebike-g60pro.jpg?v=1775824058'
    ],
    description: 'The Tank G60 Pro is a moped-style fat tire electric bike certified by UL 2849. With 750W power, hydraulic brakes, and up to 70 miles range.',
    specs: [
      { label: 'Power', value: '750W' },
      { label: 'Range', value: '70+ Miles' },
      { label: 'Brakes', value: 'Hydraulic Brakes' },
      { label: 'Top Speed', value: '20 MPH' }
    ],
    variants: [
      { name: 'G60 Pro', slug: 'g60-pro', price: 999, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293' },
      { name: 'G60 Pro*2', slug: 'g60-pro-2', price: 1898, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293' }
    ]
  },
  {
    id: '29',
    title: 'HappyRun G300 SE Electric Mini Dirt Bike',
    slug: 'happyrun-electric-dirt-bike-g300-se',
    price: 799,
    category: 'Off-Road Models',
    image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
    images: [
      'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
      'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-mini-dirt-bike.jpg?v=1775038648'
    ],
    description: 'Perfect for teens and adults, the G300 SE offers a mid-drive motor with 4500W peak power, 45 miles range, and a top speed of 36 MPH.',
    specs: [
      { label: 'Power', value: '4500W' },
      { label: 'Range', value: 'Up to 45 Miles' },
      { label: 'Max Load', value: '330 lbs' },
      { label: 'Top Speed', value: '36 MPH' }
    ],
    variants: [
      { name: 'Orange', slug: 'orange', price: 799, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-dirt_400x.jpg?v=1775038648' },
      { name: 'Blue', slug: 'blue', price: 799, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-blue_400x.jpg?v=1775038648' },
      { name: 'Camo', slug: 'camo', price: 1199, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-camo_400x.jpg?v=1775038648' }
    ]
  }
];

function updateShopPage() {
  const file = './app/shop/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  
  const insertIndex = content.lastIndexOf('];');
  if (insertIndex > -1) {
    const listObjects = NEW_PRODUCTS.map(p => `  {
    id: '${p.id}',
    title: '${p.title.replace(/'/g, "\\'")}',
    slug: '${p.slug}',
    price: ${p.price},
    category: '${p.category}',
    image: '${p.image}',
    ${p.isNew ? 'isNew: true,' : ''}
  },`).join('\n');
    
    content = content.slice(0, insertIndex) + listObjects + '\n' + content.slice(insertIndex);
    fs.writeFileSync(file, content, 'utf8');
  }
}

function updateCategoriesPage() {
  const file = './app/categories/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  
  const insertIndex = content.lastIndexOf('];');
  if (insertIndex > -1) {
    const listObjects = NEW_PRODUCTS.map(p => `  {
    id: '${p.id}',
    title: '${p.title.replace(/'/g, "\\'")}',
    slug: '${p.slug}',
    price: ${p.price},
    category: '${p.category}',
    image: '${p.image}',
    ${p.isNew ? 'isNew: true,' : ''}
  },`).join('\n');
    
    content = content.slice(0, insertIndex) + listObjects + '\n' + content.slice(insertIndex);
    fs.writeFileSync(file, content, 'utf8');
  }
}

function updateProductPage() {
  const file = './app/shop/[slug]/page.tsx';
  let content = fs.readFileSync(file, 'utf8');
  
  // Update PRODUCTS dictionary
  const insertIndex = content.indexOf('return (products as any)[slug]');
  if (insertIndex > -1) {
    const dictObjects = NEW_PRODUCTS.map(p => `    '${p.slug}': {
      id: '${p.id}',
      title: '${p.title.replace(/'/g, "\\'")}',
      slug: '${p.slug}',
      price: ${p.price},
      category: '${p.category}',
      image: '${p.image}',
      images: ${JSON.stringify(p.images)},
      description: '${p.description.replace(/'/g, "\\'")}',
      specs: ${JSON.stringify(p.specs)},
      variants: ${JSON.stringify(p.variants)}
    },`).join('\n');
    
    const before = content.slice(0, insertIndex - 4); // "  };\n"
    const after = content.slice(insertIndex - 4);
    content = before + ',\n' + dictObjects + after;
  }
  
  // Update generateStaticParams
  const arrayStart = content.indexOf('const productSlugs = [');
  const arrayEnd = content.indexOf('];', arrayStart);
  if (arrayStart > -1 && arrayEnd > -1) {
    let slugs = content.slice(arrayStart + 22, arrayEnd).split(',').map(s => s.trim().replace(/'/g, ''));
    slugs = slugs.filter(s => s);
    NEW_PRODUCTS.forEach(p => {
      if (!slugs.includes(p.slug)) slugs.push(p.slug);
    });
    
    const newArrayStr = slugs.map(s => `    '${s}'`).join(',\n');
    content = content.slice(0, arrayStart + 23) + '\n' + newArrayStr + '\n  ' + content.slice(arrayEnd);
  }
  
  fs.writeFileSync(file, content, 'utf8');
}

updateShopPage();
updateCategoriesPage();
updateProductPage();
