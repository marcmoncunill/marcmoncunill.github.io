/* Real document URLs with the existing scene lifecycle and legacy hash links. */
(()=>{
 const data=window.portfolioSEOData;
 function normalizeLocation(){
  const legacy=location.hash.startsWith('#/')?data.href(location.hash):null;
  if(legacy!==null){const url=new URL(legacy,location.origin);url.search=location.search;history.replaceState(history.state,'',url.pathname+url.search+url.hash);}
  else if(location.pathname==='/index.html')history.replaceState(history.state,'','/'+location.search+location.hash);
 }
 normalizeLocation();
 // Runs before the original navigation listener, including old shared links.
 window.addEventListener('hashchange',normalizeLocation);
 // Keep the scene/cursor/hover listeners' existing navigation contract.
 window.addEventListener('popstate',()=>{normalizeLocation();window.dispatchEvent(new Event('hashchange'));});
 const routeHash=()=>data.route(location.pathname,location.hash)||location.hash;
 function rewriteLinks(root=document){
  root.querySelectorAll('a[href^="#/"]').forEach(a=>{const next=data.href(a.getAttribute('href'));if(next!==null)a.setAttribute('href',next);});
  root.querySelectorAll('a[data-page-anchor]').forEach(a=>a.setAttribute('href',location.pathname+'#'+a.dataset.pageAnchor));
 }
 function update(hash=routeHash()){
  const page=data.pageFor(hash),url=data.origin+page.path,image=data.origin+'/assets/'+page.image;
  document.title=page.title;
  const dimensions=typeof imageMetadata==='undefined'?null:imageMetadata[page.image];
  const values={
   description:page.description,'og:title':page.title,'og:description':page.description,'og:url':url,
   'og:image':image,'og:image:alt':page.imageAlt,'og:image:type':page.image.endsWith('.jpg')?'image/jpeg':'image/webp',
   'og:image:width':String(page.imageWidth||dimensions?.width||''),'og:image:height':String(page.imageHeight||dimensions?.height||''),
   'twitter:title':page.title,'twitter:description':page.description,'twitter:image':image,'twitter:image:alt':page.imageAlt
  };
  for(const [key,value] of Object.entries(values)){
   const attribute=key.startsWith('og:')?'property':'name';
   const meta=document.head.querySelector('meta['+attribute+'="'+key+'"]');if(meta)meta.content=value;
  }
  const canonical=document.head.querySelector('link[rel="canonical"]');if(canonical)canonical.href=url;
  const graph=document.getElementById('portfolio-structured-data');if(graph)graph.textContent=JSON.stringify(data.graph(page));
  rewriteLinks();
 }
 function linkRoute(anchor){
  if(!anchor||anchor.hasAttribute('download')||anchor.target&&anchor.target!=='_self')return null;
  const raw=anchor.getAttribute('href');if(!raw||raw==='#main'||raw==='#top'||anchor.dataset.pageAnchor)return null;
  if(raw.startsWith('#/'))return data.href(raw)===null?null:raw;
  const url=new URL(raw,document.baseURI);
  if(url.origin!==location.origin||!data.findPath(url.pathname))return null;
  return data.route(url.pathname,url.hash);
 }
 function navigate(anchor){
  const hash=linkRoute(anchor);if(hash===null)return false;
  const destination=data.href(hash);if(destination===null)return false;
  const next=new URL(destination,location.origin);next.search=new URL(anchor.href).search||location.search;
  history.pushState(null,'',next.pathname+next.search+next.hash);
  window.dispatchEvent(new Event('hashchange'));return true;
 }
 window.portfolioSEO={routeHash,update,rewriteLinks,linkRoute,navigate};
})();
