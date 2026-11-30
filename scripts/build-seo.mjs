import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const projectRoot=fileURLToPath(new URL('../',import.meta.url));
const dist=path.join(projectRoot,'dist');
const read=file=>fs.readFileSync(path.join(dist,file),'utf8');
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function templateContext(){
 const context=vm.createContext({document:{querySelector:()=>({}),addEventListener:()=>{}},matchMedia:()=>({matches:false}),URL,URLSearchParams});
 context.window=context;
 for(const file of ['seo-data.js','image-data.js','cover-media.js','app.js','workshop-projects.js','amazon-dock.js','garden-project.js'])vm.runInContext(read(file),context,{filename:file,timeout:1000});
 return context;
}

export function collectArtifacts(){
 const context=templateContext(),data=context.portfolioSEOData;
 let shell=read('index.html')
  .replace(/\s*<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,'')
  .replace(/\s*<title>[\s\S]*?<\/title>/,'')
  .replace(/\s*<meta name="description"[^>]*>/,'')
  .replace(/\s*<link rel="icon"[^>]*>/,'')
  .replace(/<body(?:\s[^>]*)?>/,'<body>')
  .replace(/<main\b[^>]*>[\s\S]*?<\/main>/,'<main id="main" tabindex="-1"></main>');
 if(!shell.includes('src="seo-data.js'))shell=shell.replace('  <script src="image-data.js','  <script src="seo-data.js?v=seo-r28" defer></script>\n  <script src="seo.js?v=seo-r28" defer></script>\n  <script src="image-data.js');
 for(const file of ['app.js','interactions.js','a3-water.js','shadow-entry.js','seo-data.js','seo.js','styles.css','ev-detail.js','ev-detail.css','about.css','a3-water.css','garden-project.css','contrapposto.css','workshop-projects.js','workshop-projects.css','image-data.js','editorial.css','amazon-dock.js','garden-project.js']){
  const version=crypto.createHash('sha256').update(read(file)).digest('hex').slice(0,12);
  shell=shell.replace(new RegExp(file.replaceAll('.','\\.')+'\\?v=[^"\\s]+'),file+'?v='+version);
 }
 const artifacts=new Map();
 for(const page of data.pages){
  const expression=page.view==='home'?'home()':page.view==='about'?'aboutPage()':page.view==='publication'?'publication()':page.view==='a3-collection'?'a3()':`(()=>{const p=projects.find(p=>p.id===${JSON.stringify(page.view)})||window.portfolioWorkshops.items.find(p=>p.id===${JSON.stringify(page.view)});return projectDetail(p,productProjects.indexOf(p));})()`;
  let content=vm.runInContext(expression,context,{timeout:1000});
  // Reuse the exact existing templates. Only URLs and loading priority differ.
  content=content.replace(/<img\b[^>]*>/,tag=>tag.includes('fetchpriority=')?tag:tag.replace('<img ','<img fetchpriority="high" '));
  const imageMeta=vm.runInContext(`imageMetadata[${JSON.stringify(page.image)}]`,context);
  const width=page.imageWidth||imageMeta?.width,height=page.imageHeight||imageMeta?.height;
  const canonical=data.origin+page.path,image=data.origin+'/assets/'+page.image;
  const meta=[
   '  <!-- SEO:START -->',
   '  <base href="/">',
   `  <title>${escape(page.title)}</title>`,
   `  <meta name="description" content="${escape(page.description)}">`,
   '  <meta name="robots" content="index, follow, max-image-preview:large">',
   '  <meta name="author" content="Marc Moncunill">',
   `  <link rel="canonical" href="${canonical}">`,
   '  <link rel="icon" href="favicon.svg" type="image/svg+xml" sizes="any">',
   '  <meta property="og:type" content="website">',
   '  <meta property="og:site_name" content="Marc Moncunill · Portafoli">',
   '  <meta property="og:locale" content="ca_ES">',
   `  <meta property="og:title" content="${escape(page.title)}">`,
   `  <meta property="og:description" content="${escape(page.description)}">`,
   `  <meta property="og:url" content="${canonical}">`,
   `  <meta property="og:image" content="${image}">`,
   `  <meta property="og:image:type" content="${page.image.endsWith('.jpg')?'image/jpeg':'image/webp'}">`,
   `  <meta property="og:image:width" content="${width}">`,
   `  <meta property="og:image:height" content="${height}">`,
   `  <meta property="og:image:alt" content="${escape(page.imageAlt)}">`,
   '  <meta name="twitter:card" content="summary_large_image">',
   `  <meta name="twitter:title" content="${escape(page.title)}">`,
   `  <meta name="twitter:description" content="${escape(page.description)}">`,
   `  <meta name="twitter:image" content="${image}">`,
   `  <meta name="twitter:image:alt" content="${escape(page.imageAlt)}">`,
   '  <script id="portfolio-structured-data" type="application/ld+json">'+JSON.stringify(data.graph(page)).replaceAll('<','\\u003c')+'</script>',
   '  <!-- SEO:END -->'
  ].join('\n');
  let html=shell.replace('<meta name="theme-color" content="#f6f5f0">','<meta name="theme-color" content="#f6f5f0">\n'+meta)
   .replace('<main id="main" tabindex="-1"></main>',`<main id="main" tabindex="-1" data-seo-view="${page.view}">${content}</main>`);
  if(page.view!=='home')html=html.replace('<body>','<body class="project-page">');
  html=html.replace(/\bhref="(#\/[^"\s]*)"/g,(all,hash)=>{const url=data.href(hash);return url===null?all:'href="'+escape(url)+'"';})
   .replace(/\bhref="(?:[^"#]*\/)?#(main|top)"(?: data-page-anchor="(?:main|top)")?/g,(_,id)=>`href="${page.path}#${id}" data-page-anchor="${id}"`);
  const file=page.path==='/'?'index.html':page.path.slice(1)+'index.html';
  artifacts.set(file,html);
 }
 artifacts.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+data.pages.map(p=>'  <url><loc>'+data.origin+p.path+'</loc></url>').join('\n')+'\n</urlset>\n');
 artifacts.set('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+data.origin+'/sitemap.xml\n');
 // Same icon as before, now available at a crawlable HTTP URL.
 artifacts.set('favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#e74730"/><text x="8" y="44" font-size="36" font-family="Arial" fill="#f6f5f0">M</text></svg>\n');
 // This original poster already contains JPEG bytes despite its old .png name.
 // Copy without decoding/re-encoding, cropping or changing a single pixel.
 artifacts.set('assets/social-preview.jpg',fs.readFileSync(path.join(dist,'assets/shadow-entry-desktop.png')));
 return {artifacts,data};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const {artifacts,data}=collectArtifacts();
 for(const [file,content] of artifacts){const target=path.join(dist,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content);}
 console.log(`Generated ${data.pages.length} real HTML pages, sitemap, robots and existing identity assets.`);
}
