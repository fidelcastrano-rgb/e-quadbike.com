import fs from 'fs';
import * as cheerio from 'cheerio';
import { Project, SyntaxKind } from 'ts-morph';
import fetch from 'node-fetch';

const BASE_URL = "https://yoki-carts.en.made-in-china.com";
const TARGET_URL = `${BASE_URL}/product/keywordSearch?searchKeyword=ELECTRIC%20ATV`;

async function getProductLinks() {
    const links = new Set();
    console.log("Discovering product links...");
    for (let page = 1; page <= 4; page++) {
        try {
            const res = await fetch(`${TARGET_URL}&pageNumber=${page}`);
            if (!res.ok) break;
            const html = await res.text();
            const $ = cheerio.load(html);
            const pageLinks = [];
            $('a').each((i, el) => {
                const href = $(el).attr('href');
                if (href && href.includes('/product/') && href.endsWith('.html')) {
                    let fullUrl = href.startsWith('http') ? href : BASE_URL + href;
                    pageLinks.push(fullUrl.split('?')[0]);
                }
            });
            if (pageLinks.length === 0) break;
            
            const beforeCount = links.size;
            pageLinks.forEach(l => links.add(l));
            if (links.size === beforeCount) break;
        } catch(e) {
            console.log("Error on page " + page + ": " + e.message);
        }
    }
    return [...links];
}

async function scrapeImages(url) {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Fetch failed");
        const html = await res.text();
        const $ = cheerio.load(html);
        
        let title = $('h1').text().trim() || $('title').text().trim();
        title = title.split('-')[0].trim();
        if (!title) return null;
        
        const urlSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        
        const mainImage = $('meta[property="og:image"]').attr('content');
        const images = [];
        if (mainImage) images.push(mainImage);
        
        $('.sr-proMainInfo-slide-picItem').each((i, el) => {
            const fsrc = $(el).attr('fsrc');
            if (fsrc) {
                let imgUrl = fsrc.startsWith('//') ? 'https:' + fsrc : fsrc;
                if (!images.includes(imgUrl)) images.push(imgUrl);
            }
        });
        
        return {
            slug: urlSlug,
            mainImage: images[0] || '',
            images: images
        };
    } catch(e) {
        return null;
    }
}

async function mapConcurrent(items, max, fn) {
    let index = 0;
    const results = [];
    const workers = Array(max).fill(null).map(async () => {
        while (index < items.length) {
            const i = index++;
            results[i] = await fn(items[i]);
        }
    });
    await Promise.all(workers);
    return results;
}

async function run() {
    const links = await getProductLinks();
    console.log(`Discovered ${links.length} products. Fetching images...`);
    
    let scraped = await mapConcurrent(links, 5, scrapeImages);
    scraped = scraped.filter(p => p !== null && p.mainImage);
    
    console.log(`Scraped images for ${scraped.length} products. Updating files...`);
    
    const project = new Project();
    project.addSourceFilesAtPaths([
        'app/shop/page.tsx', 
        'app/categories/[slug]/page.tsx', 
        'app/shop/[slug]/page.tsx'
    ]);
    
    for (const sourceFile of project.getSourceFiles()) {
        let modified = false;
        
        // Update PRODUCTS array
        const arrayDecls = sourceFile.getVariableDeclarations().filter(d => d.getName() === 'PRODUCTS');
        for (const varDecl of arrayDecls) {
            const arr = varDecl.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression);
            if (arr) {
                for (const el of arr.getElements()) {
                    if (el.getKind() === SyntaxKind.ObjectLiteralExpression) {
                        const slugProp = el.getProperty('slug');
                        if (slugProp) {
                            let slug = slugProp.getInitializer().getText().replace(/['"]/g, '');
                            const s = scraped.find(p => p.slug === slug);
                            if (s && s.mainImage) {
                                const imgProp = el.getProperty('image');
                                if (imgProp) {
                                    imgProp.getInitializer().replaceWithText(`'${s.mainImage}'`);
                                    modified = true;
                                }
                            }
                        }
                    }
                }
            }
        }
        
        // Update products dictionary in [slug]/page.tsx
        const funcs = sourceFile.getFunctions();
        for (const func of funcs) {
            const pVar = func.getVariableDeclaration('products');
            if (pVar) {
                const obj = pVar.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression);
                if (obj) {
                    for (const prop of obj.getProperties()) {
                        if (prop.getKind() === SyntaxKind.PropertyAssignment) {
                            let slug = prop.getName().replace(/['"]/g, '');
                            const s = scraped.find(p => p.slug === slug);
                            if (s) {
                                const valInit = prop.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression);
                                if (valInit) {
                                    const imgProp = valInit.getProperty('image');
                                    if (imgProp && s.mainImage) {
                                        imgProp.getInitializer().replaceWithText(`'${s.mainImage}'`);
                                        modified = true;
                                    }
                                    const imagesProp = valInit.getProperty('images');
                                    if (imagesProp && s.images.length > 0) {
                                        imagesProp.getInitializer().replaceWithText(JSON.stringify(s.images));
                                        modified = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        
        if (modified) {
            sourceFile.saveSync();
            console.log(`Updated images in ${sourceFile.getBaseName()}`);
        }
    }
}

run();
