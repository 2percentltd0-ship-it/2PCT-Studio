import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
// Old project addresses that were shared or indexed before the slugs were renamed.
// Each one gets a small page that forwards to the new address.
const REDIRECTS={
  'branding/consumer-brand-system':'branding',
  'branding/cultural-brand-identity':'branding/night-of-the-angels',
  'branding/corporate-identity-refresh':'branding',
  'campaigns/live-entertainment-campaign':'branding/easyfirma',
  'campaigns/musical-key-visual':'branding/al-shiraa',
  'campaigns/social-launch-campaign':'campaigns',
  'campaigns/tour-announcement-campaign':'print/katja-holzhey',
  'campaigns/awareness-campaign':'campaigns',
  'campaigns/seasonal-content-system':'campaigns',
  'packaging/collagen-packaging-system':'packaging/nourish-purr-daily-vitality',
  'packaging/premium-supplement-range':'packaging/soma-focus-mushroom-coffee',
  'packaging/daily-wellness-packaging':'packaging/cellular-miracle-mix',
  'packaging/tea-label-collection':'packaging/green-valley-herbal-tea',
  'packaging/artisan-tea-packaging':'packaging/west-winds-single-malt',
  'packaging/limited-edition-product':'packaging/everton-hills-nebbiolo',
  'web/geopatra-launch-campaign':'campaigns/geopatra',
  'web/geopatra':'campaigns/geopatra',
  'web/corporate-website':'web/touchstone-homes',
  'web/campaign-landing-page':'web/xfloow',
  'web/ecommerce-experience':'web/firecircle',
  'web/service-platform-ui':'web/experienza',
  'web/digital-brand-hub':'web/scrumbuddy',
  'web/event-microsite':'web',
  'print/international-business-brochure':'print/architects-darling-2026',
  'print/corporate-publication':'print/fonte-drinks',
  'print/annual-report':'print/kunstrasen-konig',
  'print/sales-presentation':'print/road-assistor',
  'print/product-catalogue':'print/en-mode-avion',
  'print/premium-invitation':'print/maverick',
  'events/exhibition-experience':'branding/easyfirma',
  'events/easyfirma-3-trade-fair':'branding/easyfirma',
  'events/awards-event-identity':'events',
  'events/conference-visual-system':'events',
  'events/international-sports-event':'events',
  'events/retail-pop-up-environment':'events',
  'events/large-format-brand-rollout':'events'
};
const root=process.cwd();
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'content.js'),'utf8'),sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root,'content.de.js'),'utf8'),sandbox);
const categoriesEN=sandbox.window.SITE_CONTENT.categories;
const DE=sandbox.window.SITE_CONTENT_DE||{};
const template=fs.readFileSync(path.join(root,'portfolio-template.html'),'utf8');
const slugify=value=>String(value||'project').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const escape=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const SITE='https://www.2pctstudio.com/';
const DEFAULT_OG=SITE+'images/site/og-image.png';

// ── languages ─────────────────────────────────────────────────────────
// English lives at the site root, German under /de/. Pages are listed by their
// English path; PATHS_DE maps the few pages whose German address differs.
const PATHS_DE={'privacy/':'datenschutz/','legal-notice/':'impressum/'};
const deOf=rel=>'de/'+(PATHS_DE[rel]||rel);
const LANGS={
  en:{dir:'',ogLocale:'en_GB',privacy:'privacy/',legal:'legal-notice/',deScript:'',t:{
    HOME:'2percent home',MAINNAV:'Main navigation',PROJECTS:'Projects',HOW:'How we work',CONTACT:'Contact',TALK:"Let's talk",
    LANGUAGE:'Language',OPENMENU:'Open menu',VAT:'VAT',PRIVACY:'Privacy',LEGAL:'Legal notice'},
    projectsTitle:'Projects — 2percent',projectsDesc:'Connected brand systems by 2percent: identity, packaging, digital and events that work for your business.',
    privacyTitle:'Privacy policy — 2percent',privacyDesc:'How 2percent handles the personal data you send through this website.',privacyFile:'privacy-content.html',
    legalTitle:'Legal notice — 2percent',legalDesc:'Company information for 2percent LTD, Sofia, Bulgaria.',legalFile:'legal-en.html'},
  de:{dir:'de/',ogLocale:'de_DE',privacy:'datenschutz/',legal:'impressum/',t:{
    HOME:'2percent Startseite',MAINNAV:'Hauptnavigation',PROJECTS:'Projekte',HOW:'So arbeiten wir',CONTACT:'Kontakt',TALK:'Sprechen wir',
    LANGUAGE:'Sprache',OPENMENU:'Menü öffnen',VAT:'USt-IdNr.',PRIVACY:'Datenschutz',LEGAL:'Impressum'},
    projectsTitle:'Projekte — 2percent',projectsDesc:'Vernetzte Markensysteme von 2percent: Corporate Design, Verpackung, Web und Events, die Ihr Unternehmen voranbringen.',
    privacyTitle:'Datenschutzerklärung — 2percent',privacyDesc:'Wie 2percent mit den personenbezogenen Daten umgeht, die Sie über diese Website senden.',privacyFile:'privacy-content-de.html',
    legalTitle:'Impressum — 2percent',legalDesc:'Anbieterkennzeichnung der 2percent LTD, Sofia, Bulgarien.',legalFile:'legal-de.html'}
};
LANGS.de.deScript=null; // set per page (needs the relative root)

// German category and project texts on top of content.js
const localize=(lang)=>{
  if(lang!=='de') return categoriesEN;
  return Object.fromEntries(Object.entries(categoriesEN).map(([key,c])=>{
    const d=DE.categories?.[key]||{};
    return [key,{...c,title:d.title||c.title,lead:d.lead||c.lead,images:c.images.map(p=>{
      const dp=DE.projects?.[p.slug]||{};
      return {...p,title:dp.title||p.title,summary:dp.summary||p.summary};
    })}];
  }));
};

// rel = the page's English path from the site root, e.g. 'work/print/' ('' = homepage)
const page=(lang,rel,{title,description,category='',project='',logo='',ogImage=DEFAULT_OG})=>{
  const L=LANGS[lang];
  const ownRel=lang==='de'?deOf(rel):rel;
  const depth=ownRel.split('/').filter(Boolean).length;
  const ROOT='../'.repeat(depth);
  const urlEN=SITE+rel, urlDE=SITE+deOf(rel);
  const sw=[['en','EN',ROOT+rel+'index.html'],['de','DE',ROOT+deOf(rel)+'index.html']]
    .map(([l,label,href])=>`<a href="${href}" hreflang="${l}" lang="${l}"${l===lang?' aria-current="page"':''}>${label}</a>`).join('');
  let html=template
    .replaceAll('%%OGIMAGE%%',ogImage).replaceAll('%%TITLE%%',escape(title)).replaceAll('%%DESCRIPTION%%',escape(description))
    .replaceAll('%%CANONICAL%%',lang==='de'?urlDE:urlEN).replaceAll('%%URL_EN%%',urlEN).replaceAll('%%URL_DE%%',urlDE)
    .replaceAll('%%LANG%%',lang).replaceAll('%%OGLOCALE%%',L.ogLocale).replaceAll('%%LANGSWITCH%%',sw)
    .replaceAll('%%HOME%%',ROOT+L.dir).replaceAll('%%PRIVACYPATH%%',L.privacy+'index.html').replaceAll('%%LEGALPATH%%',L.legal+'index.html')
    .replaceAll('%%DE_SCRIPT%%',lang==='de'?`<script src="${ROOT}content.de.js?v=41"></script>`:'')
    .replaceAll('%%ROOT%%',ROOT).replaceAll('%%CATEGORY%%',escape(category)).replaceAll('%%PROJECT%%',escape(project)).replaceAll('%%LOGO%%',escape(logo));
  for(const [k,v] of Object.entries(L.t)) html=html.replaceAll(`%%T_${k}%%`,escape(v));
  return html;
};
const write=(lang,rel,html)=>{
  const dir=path.join(root,lang==='de'?deOf(rel):rel);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),html);
};
const legalPage=(lang,rel,title,description,file)=>{
  const body=fs.readFileSync(path.join(root,'tools',file),'utf8');
  let html=page(lang,rel,{title,description});
  html=html.replace('<main id="portfolio-content"></main>',`<main class="legal">\n${body}\n</main>`).replace(/<script src="[^"]*portfolio\.js[^"]*"><\/script>/,'').replace(' class="is-active"','');
  write(lang,rel,html);
};

const urls=[];
const addUrl=rel=>urls.push([SITE+rel,SITE+deOf(rel)]);

// generated folders are rebuilt from scratch so renamed projects leave nothing behind
for(const dir of ['work','de/work']) fs.rmSync(path.join(root,dir),{recursive:true,force:true});

addUrl('');
for(const lang of ['en','de']){
  const L=LANGS[lang];
  const categories=localize(lang);
  write(lang,'work/',page(lang,'work/',{title:L.projectsTitle,description:L.projectsDesc}));
  for(const [key,category] of Object.entries(categories)){
    const projectAssets=new Set(category.images.flatMap(project=>[project.coverSrc,project.src,...(project.gallery||[]).map(a=>a.src)]).filter(Boolean));
    if(projectAssets.has(category.cover?.src)) throw new Error(`${key}: the homepage category cover must use an independent file, not a project asset`);
    write(lang,`work/${key}/`,page(lang,`work/${key}/`,{title:`${category.title} — 2percent`,description:category.lead,category:key}));
    category.images.forEach((project,index)=>{
      const slug=project.slug||`${slugify(project.title||project.company||'project')}-${index+1}`;
      const title=project.title||project.company||`Project ${index+1}`;
      const ogCover=project.coverSrc||project.src;
      write(lang,`work/${key}/${slug}/`,page(lang,`work/${key}/${slug}/`,{title:`${title} — ${category.title} — 2percent`,description:project.summary||category.lead,category:key,project:slug,ogImage:ogCover?SITE+ogCover:DEFAULT_OG}));
      // logo collections: one page per logo, inside the collection's folder
      (project.logos||[]).filter(l=>!l.hidden).forEach(l=>{
        const story=(lang==='de'&&l.storyDe)||l.story||project.summary||category.lead;
        write(lang,`work/${key}/${slug}/${l.slug}/`,page(lang,`work/${key}/${slug}/${l.slug}/`,{title:`${l.name} — ${title} — 2percent`,description:story,category:key,project:slug,logo:l.slug,ogImage:`${SITE}images/logos/${l.slug}-01.webp`}));
      });
    });
  }
  legalPage(lang,'privacy/',L.privacyTitle,L.privacyDesc,L.privacyFile);
  legalPage(lang,'legal-notice/',L.legalTitle,L.legalDesc,L.legalFile);
}
addUrl('work/');
for(const [key,category] of Object.entries(categoriesEN)){
  addUrl(`work/${key}/`);
  category.images.forEach((project,index)=>{
    const slug=project.slug||`${slugify(project.title||project.company||'project')}-${index+1}`;
    addUrl(`work/${key}/${slug}/`);
    (project.logos||[]).filter(l=>!l.hidden).forEach(l=>addUrl(`work/${key}/${slug}/${l.slug}/`));
  });
}
addUrl('privacy/'); addUrl('legal-notice/');

// old English addresses forward to their new pages
const workDir=path.join(root,'work');
for(const [from,to] of Object.entries(REDIRECTS)){
  const dir=path.join(workDir,from);
  if(fs.existsSync(path.join(dir,'index.html'))) continue; // a real page lives here now
  fs.mkdirSync(dir,{recursive:true});
  const depth=from.split('/').length+1;
  const rel='../'.repeat(depth)+'work/'+to+'/index.html';
  const abs=`https://www.2pctstudio.com/work/${to}/`;
  fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Moved — 2percent</title><meta name="robots" content="noindex"><link rel="canonical" href="${abs}"><meta http-equiv="refresh" content="0; url=${rel}"><script>location.replace(${JSON.stringify(rel)}+location.hash)</script></head><body><a href="${rel}">This page has moved.</a></body></html>\n`);
}
// German project addresses that moved to another discipline
const REDIRECTS_DE={'web/geopatra':'campaigns/geopatra'};
for(const [from,to] of Object.entries(REDIRECTS_DE)){
  const dir=path.join(root,'de/work',from);
  if(fs.existsSync(path.join(dir,'index.html'))) continue;
  fs.mkdirSync(dir,{recursive:true});
  const rel='../'.repeat(from.split('/').length+1)+'work/'+to+'/index.html';
  const abs=`https://www.2pctstudio.com/de/work/${to}/`;
  fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="de"><head><meta charset="UTF-8"><title>Umgezogen — 2percent</title><meta name="robots" content="noindex"><link rel="canonical" href="${abs}"><meta http-equiv="refresh" content="0; url=${rel}"><script>location.replace(${JSON.stringify(rel)}+location.hash)</script></head><body><a href="${rel}">Diese Seite ist umgezogen.</a></body></html>\n`);
}

// sitemap: every page in both languages, each pointing to its translation
const alt=(en,de)=>`<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="de" href="${de}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.flatMap(([en,de])=>[`  <url><loc>${en}</loc>${alt(en,de)}</url>`,`  <url><loc>${de}</loc>${alt(en,de)}</url>`]).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root,'sitemap.xml'),sitemap);
