/* Navigation, accessible media, and a reversible gravity gesture. No runtime dependencies. */
let currentView='';
let hasRendered=false;
let heroHeight=0;
let gravityLetters=[];
let lastGravity=-1;
let routeAnimation=null;
let aboutGalleryCleanup=null;
function setupAboutGallery(){
  const gallery=main.querySelector('.about-light-gallery');
  if(!gallery)return;
  const slides=[...gallery.querySelectorAll('.about-light-slide')];
  const controls=gallery.querySelector('.about-light-controls');
  const count=gallery.querySelector('.about-light-count');
  const announcement=gallery.querySelector('.about-light-announcement');
  const listeners=new AbortController();
  let index=0,timer=0,serial=0,alive=true,visible=false;
  controls.hidden=false;
  gallery.querySelectorAll('[data-about-slide]').forEach(button=>button.hidden=false);
  function schedule(){
    clearTimeout(timer);
    const running=alive&&visible&&!document.hidden;
    gallery.dataset.running=String(running);
    if(running)timer=setTimeout(()=>show(index+1,false),6000);
  }
  async function show(next,manual){
    clearTimeout(timer);
    const request=++serial,target=(next+slides.length)%slides.length;
    const img=slides[target].querySelector('img');
    img.loading='eager';
    try{await img.decode();}catch{schedule();return;}
    if(!alive||request!==serial)return;
    slides[index].hidden=true;slides[target].hidden=false;index=target;
    gallery.dataset.slide=String(index+1);
    count.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
    if(manual)announcement.textContent=slides[index].querySelector('figcaption').textContent;
    slides[(index+1)%slides.length].querySelector('img').loading='eager';
    schedule();
  }
  const on=(target,event,handler)=>target.addEventListener(event,handler,{signal:listeners.signal});
  on(gallery,'click',event=>{
    const button=event.target.closest('button');if(!button)return;
    show(index+(button.dataset.aboutSlide==='next'?1:-1),true);
  });
  on(gallery,'keydown',event=>{
    if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1),true);}
  });
  on(document,'visibilitychange',schedule);
  const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible){slides[index].querySelector('img').loading='eager';slides[(index+1)%slides.length].querySelector('img').loading='eager';}
    schedule();
  },{threshold:.2});
  observer.observe(gallery);gallery.dataset.slide='1';schedule();
  aboutGalleryCleanup=()=>{alive=false;serial++;clearTimeout(timer);listeners.abort();observer.disconnect();};
}
// Explicit preview/visitor choice affects only the title, never the system preference.
const requestedGravity=new URLSearchParams(location.search).get('gravity');
let gravityChoice=requestedGravity==='on'?true:requestedGravity==='off'?false:null;
function gravityIsEnabled(){return gravityChoice??!reducedMotion;}
function syncGravityControl(){
  const enabled=gravityIsEnabled();
  hero?.classList.toggle('gravity-is-enabled',enabled);
  const button=main.querySelector('.gravity-toggle');
  if(button){button.textContent=enabled?'Atura la gravetat':'Activa la gravetat';button.setAttribute('aria-pressed',String(enabled));}
}

function focusContent(target=main){
  if(!target)return;
  if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
}

function portfolioRoute(){return window.portfolioSEO?.routeHash()||location.hash;}
function isAboutHash(hash=portfolioRoute()){return hash==='#/sobre-mi'||hash==='#/#about';}
function sectionFromHash(hash=portfolioRoute()){
  return hash.match(/^#\/#(work|experimentacio)$/)?.[1]||null;
}

function scrollToDestination(focus=false,smooth=false){
  const section=sectionFromHash();
  const target=section?document.getElementById(section):(window.portfolioWorkshops?.destination(portfolioRoute())||(portfolioRoute().endsWith('/lectura')?document.querySelector('.publication-controls'):null));
  if(target)target.scrollIntoView({behavior:smooth&&!reducedMotion?'smooth':'instant',block:'start'});
  else window.scrollTo({top:0,behavior:smooth&&!reducedMotion?'smooth':'instant'});
  if(focus)focusContent(target?.querySelector('h2')||target||main.querySelector('h1')||main);
}

function markNavigation(){
  const section=sectionFromHash();
  const experiment=portfolioRoute().startsWith('#/experimentacio/');
  document.querySelectorAll('[data-nav]').forEach(link=>{
    const active=isAboutHash()?link.dataset.nav==='about':section===link.dataset.nav||(document.body.classList.contains('project-page')&&link.dataset.nav===(experiment?'experimentacio':'work'));
    if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
}

function reserveImageDimensions(){
  document.querySelectorAll('main img[src]').forEach(img=>{
    const file=img.getAttribute('src').replace(/^assets\//,'').split('?')[0];
    const data=imageMetadata[file];
    if(data){img.width=data.width;img.height=data.height;}
  });
}

function describeDownloads(){
  const weights={
    'taller-nous-materials-marc-moncunill.pdf':'22,5 MB',
    'the-shadow-set-instruccions-web.pdf':'2,9 MB',
    'safata-i-bol-marc-moncunill.pdf':'9,1 MB',
    'mirall-marc-moncunill.pdf':'3 MB'
  };
  main.querySelectorAll('a[href*=".pdf"]').forEach(link=>{
    const filename=link.getAttribute('href').split('/').pop().split('?')[0];
    if(weights[filename]&&!link.querySelector('.pdf-size')){
      const size=document.createElement('span');size.className='pdf-size';size.textContent=weights[filename];link.append(size);
    }
  });
}

function setupReveals(){
  observer?.disconnect();
  const elements=[...main.querySelectorAll('.reveal')];
  elements.forEach(el=>el.classList.remove('is-ready'));
  if(reducedMotion||!('IntersectionObserver' in window))return;
  observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
  },{threshold:.04});
  elements.forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight){el.classList.add('is-ready');observer.observe(el);}
    else el.classList.add('visible');
  });
}

function setupGravity(){
  heroName=main.querySelector('.hero-name');hero=main.querySelector('.hero');
  heroHeight=hero?.offsetHeight||0;lastGravity=-1;
  gravityLetters=heroName?[...heroName.querySelectorAll('.hero-letter,.hero-mark')].map((el,index)=>({
    el,
    delay:.018+(index%5)*.024,
    distance:.52+(index%4)*.035,
    drift:((index*13)%17-8)*(innerWidth<600?2:5),
    rotation:((index*17)%37-18)*1.8
  })):[];
  syncGravityControl();
}

function updateScroll(){
  scrollScheduled=false;
  const y=window.scrollY;
  const solid=document.body.classList.contains('project-page')||y>110;
  header.classList.toggle('is-solid',solid);
  // An invisible link must never be an invisible stop in the tab order.
  const wordmark=header.querySelector('.wordmark');
  const wordmarkVisible=solid||document.activeElement===wordmark;
  wordmark.tabIndex=wordmarkVisible?0:-1;
  if(wordmarkVisible)wordmark.removeAttribute('aria-hidden');else wordmark.setAttribute('aria-hidden','true');
  if(!hero||!heroHeight)return;
  const gravityEnabled=gravityIsEnabled();
  const progress=gravityEnabled?Math.max(0,Math.min(1,y/(heroHeight*.85))):0;
  if(progress===lastGravity)return;
  lastGravity=progress;
  hero.classList.toggle('is-gravity-active',progress>0&&progress<1&&gravityEnabled);
  gravityLetters.forEach(letter=>{
    if(!progress){letter.el.style.removeProperty('transform');return;}
    const t=Math.max(0,Math.min(1,(progress-letter.delay)/(1-letter.delay)));
    // Quadratic travel gives an accelerating fall. Scroll is the clock, so reverse scroll
    // rebuilds the exact original word without a running physics loop or accumulated drift.
    const fall=t*t;
    letter.el.style.transform=`translate3d(${(letter.drift*fall).toFixed(2)}px,${(heroHeight*letter.distance*fall).toFixed(2)}px,0) rotate(${(letter.rotation*fall).toFixed(2)}deg)`;
  });
}

function scheduleScroll(){if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateScroll);}}

// A small reduction in wheel travel inside cases, without adding momentum.
// Touch, keyboard, zoom, horizontal gestures and nested scrollers stay native.
const projectWheelPointer=matchMedia('(hover: hover) and (pointer: fine)');
const a3ScrollDebug=new URLSearchParams(location.search).get('a3-scroll-debug')==='on';
const a3ScrollChoice=new URLSearchParams(location.search).get('a3-scroll-motion');
let a3WheelFrame=0,a3WheelTarget=0,a3WheelTime=0;
function stopA3Wheel(){cancelAnimationFrame(a3WheelFrame);a3WheelFrame=0;a3WheelTime=0;if(a3ScrollDebug)document.documentElement.dataset.a3WheelActive='false';}
function stepA3Wheel(now){
  a3WheelFrame=0;
  if(!portfolioRoute().startsWith('#/project/a3-collection')||document.hidden||document.querySelector('dialog[open]')){stopA3Wheel();return;}
  const dt=a3WheelTime?Math.min(40,now-a3WheelTime):16;a3WheelTime=now;
  const limit=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  a3WheelTarget=Math.max(0,Math.min(limit,a3WheelTarget));
  const gap=a3WheelTarget-scrollY;
  const settled=Math.abs(gap)<1.2;
  const travel=Math.min(Math.abs(gap),Math.max(1,Math.abs(gap)*(1-Math.exp(-dt/65))));
  const top=settled?a3WheelTarget:scrollY+Math.sign(gap)*travel;
  window.scrollTo({top,left:scrollX,behavior:'instant'});
  if(!settled)a3WheelFrame=requestAnimationFrame(stepA3Wheel);
  else{a3WheelTime=0;if(a3ScrollDebug)document.documentElement.dataset.a3WheelActive='false';}
}
window.addEventListener('keydown',stopA3Wheel,{passive:true});
window.addEventListener('pointerdown',stopA3Wheel,{passive:true});
window.addEventListener('touchstart',stopA3Wheel,{passive:true});
window.addEventListener('resize',stopA3Wheel,{passive:true});
window.addEventListener('hashchange',stopA3Wheel);
document.addEventListener('visibilitychange',stopA3Wheel);
function slowProjectWheel(event){
  if(document.body.classList.contains('ev-detail-active'))return;
  if(!document.body.classList.contains('project-page')||!projectWheelPointer.matches||
    !event.cancelable||event.defaultPrevented||event.ctrlKey||event.metaKey||
    event.altKey||event.shiftKey||!event.deltaY||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
  const target=event.target instanceof Element?event.target:null;
  if(!target||document.querySelector('dialog[open]')||
    target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))return;
  for(let element=target;element&&element!==document.body;element=element.parentElement){
    if(element.scrollHeight>element.clientHeight+1&&
      /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY))return;
  }
  const unit=event.deltaMode===1?16:event.deltaMode===2?innerHeight:1;
  const limit=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const a3=portfolioRoute().startsWith('#/project/a3-collection');
  if(a3&&a3ScrollDebug){
    const d=document.documentElement.dataset;
    d.a3WheelInput=String((Number(d.a3WheelInput)||0)+event.deltaY*unit);
    d.a3WheelEvents=String((Number(d.a3WheelEvents)||0)+1);
  }
  const base=a3&&a3WheelFrame?a3WheelTarget:scrollY;
  const next=Math.max(0,Math.min(limit,base+event.deltaY*unit*(a3?.72:.82)));
  if(next===scrollY)return;
  event.preventDefault();
  if(a3&&(a3ScrollChoice==='on'||(a3ScrollChoice!=='off'&&!reducedMotion))){
    if(a3ScrollDebug)document.documentElement.dataset.a3WheelActive='true';
    a3WheelTarget=next;if(!a3WheelFrame)a3WheelFrame=requestAnimationFrame(stepA3Wheel);return;
  }
  // Explicit instant movement also avoids extra motion under reduced motion.
  window.scrollTo({top:next,left:scrollX,behavior:'instant'});
}
window.addEventListener('wheel',slowProjectWheel,{passive:false});

let routeSerial=0;
async function render(){
  const routeToken=++routeSerial;
  stopA3Wheel();
  const hash=portfolioRoute();
  const id=hash.match(/^#\/(?:project|experimentacio)\/([^/]+)/)?.[1];
  const p=projects.find(item=>item.id===id)||window.portfolioWorkshops?.items.find(item=>item.id===id);
  const isPublication=hash.startsWith('#/experimentacio/nous-materials');
  const isAbout=isAboutHash(hash);
  const view=isAbout?'about':isPublication?'publication':p?p.id:'home';
  if(hasRendered&&view===currentView){scrollToDestination(true);markNavigation();scheduleScroll();return;}
  let preparedShadow=null;
  if(p?.id==='the-shadow-set'&&window.portfolioShadowEntry?.prepareEntry){
    const template=document.createElement('template');template.innerHTML=projectDetail(p,productProjects.indexOf(p));
    preparedShadow=await window.portfolioShadowEntry.prepareEntry(template.content.firstElementChild,()=>routeToken===routeSerial);
    if(routeToken!==routeSerial){preparedShadow?.destroy();return;}
  }
  window.portfolioCover?.unmount();
  window.portfolioFeatured?.unmount();
  window.portfolioEVDetail?.unmount();
  window.portfolioDock?.unmount();
  window.portfolioShadowEntry?.unmount();
  window.portfolioA3Water?.unmount();
  window.portfolioGarden?.unmount();
  aboutGalleryCleanup?.();aboutGalleryCleanup=null;
  mirrorMotionCleanup?.();mirrorMotionCleanup=null;
  routeAnimation?.cancel();
  document.body.classList.toggle('project-page',!!p||isPublication||isAbout);
  if(preparedShadow){main.replaceChildren(preparedShadow.article);preparedShadow.host.remove();}
  else if(hasRendered||main.dataset.seoView!==view||!main.firstElementChild)main.innerHTML=isAbout?aboutPage():isPublication?publication():p?(p.id==='a3-collection'?a3():projectDetail(p,productProjects.indexOf(p))):home();
  document.title=isAbout?'Sobre mi — Marc Moncunill':isPublication?`${publicationTitle} — Marc Moncunill`:p?`${p.title} — Marc Moncunill`:'Marc Moncunill — Product Design Portfolio';
  window.portfolioSEO?.update(hash);
  reserveImageDimensions();setupGravity();window.portfolioCover?.mount();window.portfolioFeatured?.mount();
  if(p?.id==='mirall-fusta')setupMirrorMotion();
  if(p?.id==='rebrot')window.portfolioGarden?.mount();
  if(isAbout)setupAboutGallery();
  if(p?.id==='the-shadow-set'){showShadowPage(shadowPage);window.portfolioShadowEntry?.mount(preparedShadow);}
  if(isPublication)showPublicationPage(publicationPage);
  scrollToDestination(hasRendered);setupReveals();markNavigation();updateScroll();
  if(p?.id==='ev-charger'){window.portfolioEVDetail?.mount();window.portfolioDock?.mount();}
  // A³ now uses a static finish rack; no water renderer is mounted.
  if(hasRendered&&p?.id!=='ev-charger'&&p?.id!=='the-shadow-set'&&!reducedMotion&&main.animate){
    routeAnimation=main.animate([{opacity:.7,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  currentView=view;hasRendered=true;
}

window.addEventListener('scroll',scheduleScroll,{passive:true});
window.addEventListener('resize',()=>{heroHeight=hero?.offsetHeight||0;lastGravity=-1;scheduleScroll();},{passive:true});
// A history traversal can emit both popstate and hashchange. Render once per URL.
let lastRouteURL=location.href;
window.addEventListener('hashchange',()=>{if(location.href===lastRouteURL)return;lastRouteURL=location.href;render();});
motionPreference.addEventListener('change',()=>{
  reducedMotion=motionPreference.matches;
  gravityChoice=null;syncGravityControl();
  routeAnimation?.cancel();lastGravity=-1;setupReveals();updateScroll();
});

document.addEventListener('click',event=>{
  if(event.target.closest('.gravity-toggle')){
    gravityChoice=!gravityIsEnabled();syncGravityControl();lastGravity=-1;updateScroll();return;
  }
  const card=event.target.closest('.project-card');
  if(card&&matchMedia('(hover: none), (pointer: coarse)').matches&&!card.classList.contains('is-preview')){
    event.preventDefault();document.querySelectorAll('.project-card.is-preview').forEach(item=>item.classList.remove('is-preview'));card.classList.add('is-preview');return;
  }
  if(!card)document.querySelectorAll('.project-card.is-preview').forEach(item=>item.classList.remove('is-preview'));
  const anchor=event.target.closest('a');
  if(anchor&&(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey))return;
  const href=anchor?.getAttribute('href');
  if(href==='#main'||anchor?.dataset.pageAnchor==='main'){
    event.preventDefault();focusContent(main);return;
  }
  if(href==='#top'||anchor?.dataset.pageAnchor==='top'){
    event.preventDefault();window.scrollTo({top:0,behavior:reducedMotion?'instant':'smooth'});focusContent(header.querySelector('.wordmark'));return;
  }
  const linkedRoute=window.portfolioSEO?.linkRoute(anchor);
  if(anchor&&(href===portfolioRoute()||linkedRoute&&linkedRoute===portfolioRoute())){
    event.preventDefault();scrollToDestination(true,true);return;
  }
  if(anchor&&linkedRoute){event.preventDefault();window.portfolioSEO.navigate(anchor);return;}
  const target=event.target.closest('[data-image]');
  if(target){
    const img=dialog.querySelector('img');
    const file=target.dataset.imageMobile&&matchMedia('(max-width:700px)').matches?target.dataset.imageMobile:target.dataset.image;
    const metadata=imageMetadata[file.split('?')[0]];
    img.src=A+file;
    img.alt=target.querySelector('img').alt;
    if(metadata){img.width=metadata.width;img.height=metadata.height;}
    dialog.querySelector('p').textContent=target.dataset.caption;
    dialog.showModal();
  }
});

const dialog=document.querySelector('#image-dialog');
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
render();
