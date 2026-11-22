# Marc Moncunill — Portafoli v29 · Compacta V03

Portada Compacta vermella seleccionada per Marc, amb la nova aixeta a 45 graus re-renderitzada des del projecte 3D en Full HD, 240 fotogrames a 30 fps.

Codi del portafoli existent, amb recursos locals i sense framework ni dependències d’instal·lació. La font del web és `dist/`: el desplegament no transforma el disseny ni les animacions.

## Obrir la web

Executa `node scripts/serve.mjs` en aquesta carpeta i obre http://127.0.0.1:8769/?motion=on per veure la seqüència amb scroll, també amb moviment reduït al sistema.

La web recorda l’elecció d’activar o aturar la portada en aquest navegador, també en tornar dels projectes o obrir un enllaç sense paràmetres. Sense una elecció prèvia es respecta el moviment reduït i es mostra la portada acabada. La petita icona inferior permet activar o aturar l’animació.

No cal instal·lar dependències. Tot el codi i tots els recursos necessaris són a `dist/`.

L’índex incorpora Amazon Dock com a projecte protagonista sobre negre, en un bloc d’alçada intermèdia que deixa veure part de la portada de l’aixeta i de la fila següent quan s'arriba a Projectes. El carregador i la plataforma es veuen més grans i sencers; en mòbil només es retallen marges foscos buits de la fotografia. El nom visible és Amazon Dock a tot el web i es conserva l’enllaç `#/project/ev-charger`. Les altres imatges mantenen les proporcions i el hover blanc originals. El mirall tanca la galeria alineat a l’esquerra, al 60% d’amplada en ordinador i dos terços en tauleta, sense retallar la fotografia; en mòbil ocupa l’amplada disponible. Una franja blanca més ampla amb el títol EXPERIMENTACIÓ separa les dues seccions. `?ev-motion=on` activa explícitament el moviment subtil d’Amazon Dock per revisar-lo; el seu botó de pausa és independent de la portada i es respecta el moviment reduït per defecte.

El detall `#/project/ev-charger` incorpora la revisió v05 d'Amazon Dock amb l'ambient d'estudi de referència aportat per Marc, basada en la v04 corregida: 360 fotogrames a pantalla completa, controlats amb scroll natiu reversible des de l'entrada, sense botons d'activació, pausa, vídeo o salt. Després del render hi ha 0,9 pantalles de blanc pur; la introducció original apareix progressivament sobre aquest blanc i es retira abans de tornar al render en sentit invers. Carrega una sola resolució per visita, amb memòria limitada i neteja en sortir. No hi ha reproducció autònoma; amb moviment reduït se suprimeix el desplaçament addicional del text. Una fallada tècnica conserva una alternativa estàtica i permet llegir el cas. Els controls de la portada de l'aixeta i del bloc protagonista continuen independents i intactes.

## Versions i publicació

A³ Collection presenta la publicació no estandarditzada fotografiada i els cinc models en composicions alternades d’imatge i text, amb els esquemes originals d’obertura i regulació. Després apareixen els renders de context i el procés. L’aigua es recalcula segons les imatges reals per esquivar-les, també al mòbil, i conserva el recorregut reversible, la bifurcació i el contacte final amb el projecte següent. Els originals i la procedència es documenten localment a `documentation/a3-editorial-r06/`.

Els cinc models comparteixen un format fotogràfic 4:5, amb l’aixeta sencera i l’original complet disponible al zoom. L’aigua prepara els desviaments amb corbes contínues i manté el mateix costat al llarg de cada imatge. A³ redueix un 28% el recorregut de la roda i hi afegeix una resposta breu quan es permet el moviment; tacte i teclat es conserven. `?a3-scroll-motion=on/off` permet revisar només aquest suavitzat, independent de l’aigua. Recuperació i comprovacions: `documentation/a3-smooth-r07/`.

Amazon Dock combina imatges grans de context i interfície amb mòduls més petits de LED i mànec, fotografies de les maquetes i renders tècnics. La informació i les imatges es veuen directament, sense carrusels. Només els tres estats LED (espera, càrrega i error) canvien al mateix espai, amb botons de color, teclat i moviment reduït. Les fotografies tenen cantonades arrodonides; els productes es mantenen sencers. Escala real mostra la maqueta de cartró al garatge al costat del cotxe vermell. A la pàgina només es mostra el plànol general; la resta són al PDF opcional de set pàgines vectorials. Els crèdits de tots els projectes conserven la presentació tipogràfica sense taules.

El mànec d’Amazon Dock ocupa tota l’amplada del seu mòdul dret i gira automàticament amb PNG transparents, sense rectangle blanc. S’aprofiten els 240 fotogrames originals; la forma i els materials es conserven. Les dues fotos petites continuen a sota. La seqüència carrega una sola resolució per visita, manté una cau limitada de dos fitxers descodificats i s’atura fora de pantalla. Inclou pausa i alternativa estàtica amb moviment reduït, amb un control opcional per activar el gir. `?handle-motion=on/off` permet revisar només aquest moviment. El PNG transparent complet és `dist/assets/amazon-dock/manec-360.png`.

The Shadow Set mostra les peces des de l'entrada amb una captura responsive del mateix render original, mentre s'inicialitza la interacció. La composició interactiva es revela quan està preparada. Es conserven geometria, materials, física, controls i neteja en sortir. La portada, l'índex, la immersió d'Amazon Dock, Liquid Glass i la resta d'entrades es conserven. Recuperació anterior a aquests ajustos: `abans-dock-modular-shadow-2026-11-02`.

Treballa i previsualitza localment a `work`. La branca `main` es reserva per a les versions aprovades; GitHub Actions en publica només `dist/` a GitHub Pages.

**No es fa cap push ni desplegament sense la instrucció explícita de Marc: «Publica els canvis».** La norma també s’aplica a la primera publicació.

- [Repositori](https://github.com/marcmoncunill/marcmoncunill.github.io)
- [Adreça configurada per a Pages](https://marcmoncunill.github.io/)
- [Procés de revisió, publicació i recuperació de versions](PUBLICACIO.md)

`npm run check` valida els recursos i la preparació per publicar. `node scripts/publication.mjs prepare` crea un checkpoint local per revisar: no envia res a GitHub. Després d’una clonació, `npm run setup:publication` activa el bloqueig local de publicacions no aprovades.

## HTML inicial i SEO

Les plantilles dels projectes continuen als mateixos fitxers JavaScript. `npm run build:seo` les renderitza sense navegador ni dependències en 13 documents HTML amb URLs pròpies. La navegació amb History API conserva els efectes i els antics enllaços amb `#/`. Els recursos compartits es resolen des de l’arrel del mateix servidor; les previsualitzacions locals continuen funcionant.

Després d’editar continguts, la capçalera compartida o les metadades de `dist/seo-data.js`, executa `npm run build:seo` i després `npm run check`. La validació rebutja pàgines generades desactualitzades abans de publicar. No s’ha de modificar manualment l’HTML generat dels interiors. `sitemap.xml` conté només les 13 URLs reals; els fragments per anar a una secció no són pàgines independents.

Conserva sempre `dist/googlecac1a0485b0ffc84.html` exactament com està: és el fitxer de verificació de Google Search Console. Les dades estructurades identifiquen Marc com a estudiant a ESDAPC La Llotja i només enllacen el perfil d’Instagram existent.

Les còpies de proves, els informes locals i les credencials s’exclouen del repositori. Les llicències de les biblioteques del component Shadow Set es conserven amb els seus fitxers originals.
