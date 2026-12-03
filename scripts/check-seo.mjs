import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {collectArtifacts,projectRoot} from './build-seo.mjs';

const dist=path.join(projectRoot,'dist');
const attr=(tag,name)=>new RegExp('\\b'+name+'="([^"]*)"').exec(tag)?.[1];
const plain=html=>html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
export function checkSEO(){
 const {artifacts,data}=collectArtifacts();
 let images=0,links=0;
 for(const [file,expected] of artifacts){
  assert(fs.existsSync(path.join(dist,file)),`Missing SEO artifact: ${file}`);
  assert(fs.readFileSync(path.join(dist,file)).equals(Buffer.from(expected)),`Stale SEO artifact: ${file}. Run npm run build:seo after content changes.`);
 }
 for(const p of data.pages){
  const file=p.path==='/'?'index.html':p.path.slice(1)+'index.html';
  const html=fs.readFileSync(path.join(dist,file),'utf8');
  assert.match(html,/<html lang="ca">/,file+' language');
  assert.equal([...html.matchAll(/<h1\b/g)].length,1,file+' must have one H1');
  assert.equal([...html.matchAll(/<title>/g)].length,1,file+' title');
  assert.equal([...html.matchAll(/<link rel="canonical"/g)].length,1,file+' canonical');
  assert(html.includes('rel="canonical" href="'+data.origin+p.path+'"'),file+' self canonical');
  assert.match(html,/<meta name="robots" content="index, follow, max-image-preview:large">/,file+' robots');
  assert(!/<meta[^>]+content="[^"]*noindex/.test(html),file+' noindex');
  const main=/<main\b[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1];
  assert(main&&plain(main).length>100,file+' must have actual initial HTML content');
  assert(!/href="#\//.test(html),file+' contains fragment-only page links');
  for(const key of ['description','twitter:card','twitter:title','twitter:description','twitter:image'])assert.equal([...html.matchAll(new RegExp('<meta name="'+key+'"','g'))].length,1,file+' '+key);
  for(const key of ['og:title','og:description','og:url','og:image','og:locale'])assert.equal([...html.matchAll(new RegExp('<meta property="'+key+'"','g'))].length,1,file+' '+key);
  for(const key of ['width','height'])assert(Number(new RegExp('<meta property="og:image:'+key+'" content="(\\d+)"').exec(html)?.[1])>0,file+' social image '+key);
  const graph=JSON.parse(/<script id="portfolio-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1]);
  assert.equal(graph['@context'],'https://schema.org');
  const person=graph['@graph'].find(n=>n['@type']==='Person');
  assert.equal(person.name,'Marc Moncunill');
  assert.equal(person.jobTitle,'Estudiant de Disseny de Producte');
  assert.deepEqual(person.sameAs,['https://www.instagram.com/marcmoncunill/']);
  assert(!person.alumniOf,'Do not claim graduation');
  assert(graph['@graph'].some(n=>n['@type']==='WebSite'&&n.url===data.origin+'/'));
  const page=graph['@graph'].find(n=>n['@type']==='WebPage'||n['@type']==='ProfilePage');
  assert.equal(page.url,data.origin+p.path);
  assert(html.includes('href="mailto:moncunillmarc@gmail.com"'),file+' contact');
  assert(html.includes('href="https://www.instagram.com/marcmoncunill/"'),file+' Instagram');
  for(const [tag] of html.matchAll(/<img\b[^>]*>/g)){
   assert(attr(tag,'alt')!==undefined,file+' image without alt');
   const src=attr(tag,'src');if(!src||src.startsWith('data:'))continue;
   const target=new URL(src,data.origin+'/');
   assert.equal(target.origin,data.origin,file+' unexpected image host');
   assert(fs.existsSync(path.join(dist,decodeURIComponent(target.pathname.slice(1)))),file+' image '+src);
   assert(Number(attr(tag,'width'))>0&&Number(attr(tag,'height'))>0,file+' missing intrinsic image dimensions');images++;
  }
  for(const [tag] of html.matchAll(/<a\b[^>]*>/g)){
   const href=attr(tag,'href');if(!href||/^(mailto:|tel:)/.test(href))continue;
   const target=new URL(href,data.origin+'/');if(target.origin!==data.origin)continue;
   const relative=decodeURIComponent(target.pathname.slice(1));
   assert(fs.existsSync(path.join(dist,relative.endsWith('/')||!relative?relative+'index.html':relative)),file+' broken link '+href);links++;
  }
 }
 const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
 const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.equal(new Set(urls).size,data.pages.length);
 assert.deepEqual(urls,Array.from(data.pages,p=>data.origin+p.path));
 assert(urls.every(u=>!u.includes('#')&&!u.includes('?')),'Sitemap includes only canonical document URLs');
 const robots=fs.readFileSync(path.join(dist,'robots.txt'),'utf8');
 assert.match(robots,/User-agent: \*\nAllow: \/\n/);
 assert(robots.includes('Sitemap: '+data.origin+'/sitemap.xml'));
 const google=fs.readFileSync(path.join(dist,'googlecac1a0485b0ffc84.html'));
 assert.equal(crypto.createHash('sha256').update(google).digest('hex'),'c3c36af78e2fa22214d6048e8e30e34b05f5977b3ffa383b0b6ccfe8d683f172','Google verification file must remain byte-exact');
 // Old entry links, section anchors and workshop/book deep links remain functional.
 const cases=[['#/project/ev-charger','/project/amazon-dock/'],['#/project/ampolla-oli','/project/contrapposto/'],['#/project/mirall-fusta','/project/el-centre-del-mon/'],['#/#work','/#work'],['#/#experimentacio','/#experimentacio'],['#/#about','/sobre-mi/'],['#/experimentacio/nous-materials/lectura','/experimentacio/nous-materials/#lectura'],['#/experimentacio/impressio-3d/rellotge','/experimentacio/impressio-3d/#taller-rellotge']];
 for(const [legacy,destination] of cases){
  assert.equal(data.href(legacy),destination);
  const url=new URL(destination,data.origin),normalized=legacy==='#/#about'?'#/sobre-mi':legacy;
  assert.equal(data.route(url.pathname,url.hash),normalized);
 }
 for(const p of data.pages)assert.equal(data.route(p.path),p.hash);
 return {pages:data.pages.length,sitemapURLs:urls.length,images,internalLinks:links,googleVerificationExact:true,generatedHTMLCurrent:true};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{console.log(JSON.stringify(checkSEO(),null,2));}catch(error){console.error(error.message);process.exitCode=1;}
}
