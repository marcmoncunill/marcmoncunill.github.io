/* Shared by the static generator and the existing browser app. No tracking. */
(()=>{
 const origin='https://marcmoncunill.github.io';
 const pages=[
  {view:'home',path:'/',hash:'#/',title:'Marc Moncunill | Product Designer & Portfolio',description:'Explore the product and industrial design portfolio of Marc Moncunill, a product design student at ESDAPC La Llotja in Barcelona. Discover selected projects, concepts and creative processes.',image:'social-preview.jpg',imageWidth:1425,imageHeight:806,imageAlt:'The Shadow Set, projecte de disseny de producte de Marc Moncunill'},
  {view:'about',path:'/sobre-mi/',hash:'#/sobre-mi',title:'Sobre mi | Marc Moncunill · Disseny de producte',description:'Marc Moncunill, d’Igualada, estudiant de Disseny de Producte a ESDAPC La Llotja, Barcelona. Materials, experimentació, il·luminació i processos de disseny.',image:'about-r26/marc-exposicio.webp',imageAlt:'Marc Moncunill en una exposició de disseny'},
  {view:'a3-collection',path:'/project/a3-collection/',hash:'#/project/a3-collection',title:'A³ Collection · Col·lecció d’aixetes | Marc Moncunill',description:'Col·lecció de cinc aixetes per a lavabo, cuina i paret. Disseny de Marc Moncunill i Blanca Gordillo: models, accionament, renders i publicació.',image:'a3-collection-arquitectonica.webp',imageAlt:'Col·lecció d’aixetes A³ de Marc Moncunill i Blanca Gordillo'},
  {view:'ev-charger',path:'/project/amazon-dock/',hash:'#/project/ev-charger',title:'Amazon Dock · Estació de càrrega | Marc Moncunill',description:'Proposta acadèmica d’estació de càrrega per a la flota d’Amazon. Disseny de producte, interfície, il·luminació LED i maquetes de Marc Moncunill.',image:'ev-dark.webp',imageAlt:'Amazon Dock, proposta d’estació de càrrega de Marc Moncunill'},
  {view:'the-shadow-set',path:'/project/the-shadow-set/',hash:'#/project/the-shadow-set',title:'The Shadow Set · Joc de construcció | Marc Moncunill',description:'Joc de construcció amb peces de metacrilat blau i taronja. Marc Moncunill explora els encaixos, la llum i les projeccions de color.',image:'shadow-assembly.webp',imageAlt:'Composició de The Shadow Set amb peces de metacrilat blau i taronja'},
  {view:'ampolla-oli',path:'/project/contrapposto/',hash:'#/project/ampolla-oli',title:'Contrapposto · Ampolla d’oli | Marc Moncunill',description:'Ampolla de vidre per a oli d’oliva verge extra. Projecte de Marc Moncunill: forma asimètrica, proposta de materials, renders, maqueta 3D i plànols.',image:'contrapposto/estudi-v19.webp',imageAlt:'Contrapposto, ampolla d’oli de vidre verd dissenyada per Marc Moncunill'},
  {view:'mirall-fusta',path:'/project/el-centre-del-mon/',hash:'#/project/mirall-fusta',title:'El centre del món · Mirall de fusta | Marc Moncunill',description:'Mirall amb marc d’avet inspirat en el sol. Disseny i construcció al taller de Marc Moncunill: tall, fresat, fixacions i acabats.',image:'mirall-palmera.webp',imageAlt:'El centre del món, mirall amb marc de fusta de Marc Moncunill'},
  {view:'safata-i-bol',path:'/project/safata-i-bol/',hash:'#/project/safata-i-bol',title:'Safata i bol · Talla de fusta | Marc Moncunill',description:'Safata d’avet i bol de til·ler fabricats per Marc Moncunill. Procés de taller amb fresadora, gúbies, polit i vernís mate.',image:'safata-bol-portada-v14.webp',imageAlt:'Safata d’avet i bol de til·ler realitzats per Marc Moncunill'},
  {view:'rebrot',path:'/project/rebrot/',hash:'#/project/rebrot',title:'Rebrot · Jardí vertical de plàstic reciclat | Marc Moncunill',description:'Jardí vertical fabricat amb plàstic reciclat de xarxes marines. Projecte de Marc Moncunill amb vídeo de muntatge, detalls del material i plànols.',image:'rebrot-r23/portada.webp',imageAlt:'Rebrot, jardí vertical de plàstic reciclat de Marc Moncunill'},
  {view:'publication',path:'/experimentacio/nous-materials/',hash:'#/experimentacio/nous-materials',title:'Experimentació amb nous materials | Marc Moncunill',description:'Proves de materials, barreges i processos de taller de Marc Moncunill. Publicació amb mostres, textures i resultats de l’experimentació.',image:'materials/portada.webp',imageAlt:'Mostres d’experimentació amb nous materials de Marc Moncunill'},
  {view:'joc-infantil',path:'/experimentacio/joc-infantil/',hash:'#/experimentacio/joc-infantil',title:'Motlles i resina · Joc infantil | Marc Moncunill',description:'Exercici de taller de Marc Moncunill: models d’escuma, motlles de silicona i reproducció en resina de formes inspirades en l’arquitectura.',image:'joc-taller.webp',imageAlt:'Composició de taller amb peces de resina de Marc Moncunill i companys de classe'},
  {view:'impressio-3d',path:'/experimentacio/impressio-3d/',hash:'#/experimentacio/impressio-3d',title:'Impressió 3D · Models i prototips | Marc Moncunill',description:'Projectes d’impressió 3D de Marc Moncunill: rellotge de paret, ampolla Contrapposto i penjador Marieta. Formes, encaixos, muntatge i aprenentatges.',image:'workshop-r15/marieta-foto.webp',imageAlt:'Penjador Marieta imprès en 3D, amb braços de fusta, sobre fons blau'},
  {view:'maquetes-i-prototips',path:'/experimentacio/maquetes-i-prototips/',hash:'#/experimentacio/maquetes-i-prototips',title:'Maquetes i prototips · Treball de taller | Marc Moncunill',description:'Maquetes de Marc Moncunill: envàs Lip Kit, reproducció d’un tamboret i comandament Kyoto. Materials, processos, muntatge i aprenentatges de taller.',image:'experiments-r12/tamboret-tres-quarts.webp',imageAlt:'Maqueta d’un tamboret de Marc Moncunill amb seient vermell i estructura grisa'}
 ];
 const person={
  '@type':'Person','@id':origin+'/#marc-moncunill',name:'Marc Moncunill',url:origin+'/',
  description:'Estudiant de Disseny de Producte a ESDAPC La Llotja, Barcelona.',
  jobTitle:'Estudiant de Disseny de Producte',
  affiliation:{'@type':'EducationalOrganization',name:'ESDAPC La Llotja',address:{'@type':'PostalAddress',addressLocality:'Barcelona',addressCountry:'ES'}},
  image:origin+'/assets/about-r26/marc-exposicio.webp',
  sameAs:['https://www.instagram.com/marcmoncunill/'],
  knowsAbout:['Disseny de producte','Disseny industrial']
 };
 const website={'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Marc Moncunill · Portafoli de disseny de producte',inLanguage:'ca',publisher:{'@id':person['@id']},about:{'@id':person['@id']}};
 const findPath=pathname=>pages.find(p=>p.path===pathname||p.path!=='/'&&p.path.slice(0,-1)===pathname);
 function href(hash){
  if(hash==='#/'||hash==='')return '/';
  if(hash==='#/#about')return '/sobre-mi/';
  const section=hash.match(/^#\/#(work|experimentacio)$/);if(section)return '/#'+section[1];
  for(const p of pages){
   if(hash===p.hash)return p.path;
   if(p.view==='publication'&&hash===p.hash+'/lectura')return p.path+'#lectura';
   if(['impressio-3d','maquetes-i-prototips'].includes(p.view)&&hash.startsWith(p.hash+'/'))return p.path+'#taller-'+hash.slice(p.hash.length+1);
  }
  return null;
 }
 function route(pathname,fragment=''){
  if(fragment.startsWith('#/')&&href(fragment)!==null)return fragment==='#/#about'?'#/sobre-mi':fragment;
  const p=findPath(pathname);if(!p)return null;
  if(p.view==='home'&&/^#(work|experimentacio)$/.test(fragment))return '#/'+fragment;
  if(p.view==='publication'&&fragment==='#lectura')return p.hash+'/lectura';
  if(['impressio-3d','maquetes-i-prototips'].includes(p.view)&&/^#taller-[a-z0-9-]+$/.test(fragment))return p.hash+'/'+fragment.slice(8);
  return p.hash;
 }
 function pageFor(hash){return pages.find(p=>hash===p.hash||p.hash!=='#/'&&hash.startsWith(p.hash+'/'))||pages[0];}
 function graph(p){
  const page={'@type':p.view==='about'?'ProfilePage':'WebPage','@id':origin+p.path+'#webpage',url:origin+p.path,name:p.title,description:p.description,inLanguage:'ca',isPartOf:{'@id':website['@id']},about:{'@id':person['@id']}};
  if(p.view==='about')page.mainEntity={'@id':person['@id']};
  return {'@context':'https://schema.org','@graph':[person,website,page]};
 }
 window.portfolioSEOData={origin,pages,person,website,findPath,href,route,pageFor,graph};
})();
