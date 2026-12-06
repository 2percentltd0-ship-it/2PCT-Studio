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
  'web/geopatra-launch-campaign':'web/geopatra',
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
const categories=sandbox.window.SITE_CONTENT.categories;
const template=fs.readFileSync(path.join(root,'portfolio-template.html'),'utf8');
const slugify=value=>String(value||'project').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const escape=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const SITE='https://www.2pctstudio.com/';
const DEFAULT_OG=SITE+'images/site/og-image.png';
const page=(title,description,canonical,rootPath,category='',project='',ogImage=DEFAULT_OG)=>template.replaceAll('%%OGIMAGE%%',ogImage).replaceAll('%%TITLE%%',escape(title)).replaceAll('%%DESCRIPTION%%',escape(description)).replaceAll('%%CANONICAL%%',canonical).replaceAll('%%ROOT%%',rootPath).replaceAll('%%CATEGORY%%',escape(category)).replaceAll('%%PROJECT%%',escape(project));
const workDir=path.join(root,'work');
// This directory contains generated pages only. Rebuild it from scratch so renamed
// or removed projects cannot leave stale, unreachable HTML files behind.
fs.rmSync(workDir,{recursive:true,force:true});
fs.mkdirSync(workDir,{recursive:true});
fs.writeFileSync(path.join(workDir,'index.html'),page('Projects — 2percent','Connected brand systems by 2percent: identity, packaging, digital and events that work for your business.','https://www.2pctstudio.com/work/','../'));
const urls=['https://www.2pctstudio.com/','https://www.2pctstudio.com/work/'];
for(const [key,category] of Object.entries(categories)){
  const projectAssets=new Set(category.images.flatMap(project=>[
    project.coverSrc,
    project.src,
    ...(project.gallery||[]).map(asset=>asset.src)
  ]).filter(Boolean));
  if(projectAssets.has(category.cover?.src)){
    throw new Error(`${key}: the homepage category cover must use an independent file, not a project asset`);
  }
  const categoryDir=path.join(root,'work',key); fs.mkdirSync(categoryDir,{recursive:true});
  fs.writeFileSync(path.join(categoryDir,'index.html'),page(`${category.title} — 2percent`,category.lead,`https://www.2pctstudio.com/work/${key}/`,'../../',key));
  urls.push(`https://www.2pctstudio.com/work/${key}/`);
  category.images.forEach((project,index)=>{
    const slug=project.slug||`${slugify(project.title||project.company||'project')}-${index+1}`;
    const projectDir=path.join(categoryDir,slug); fs.mkdirSync(projectDir,{recursive:true});
    const title=project.title||project.company||`Project ${index+1}`;
    const description=project.summary||category.lead;
    const ogCover=project.coverSrc||project.src;
    fs.writeFileSync(path.join(projectDir,'index.html'),page(`${title} — ${category.title} — 2percent`,description,`https://www.2pctstudio.com/work/${key}/${slug}/`,'../../../',key,slug,ogCover?SITE+ogCover:DEFAULT_OG));
    urls.push(`https://www.2pctstudio.com/work/${key}/${slug}/`);
  });
}
for(const [from,to] of Object.entries(REDIRECTS)){
  const dir=path.join(workDir,from);
  if(fs.existsSync(path.join(dir,'index.html'))) continue; // a real page lives here now
  fs.mkdirSync(dir,{recursive:true});
  const depth=from.split('/').length+1;
  const rel='../'.repeat(depth)+'work/'+to+'/index.html';
  const abs=`https://www.2pctstudio.com/work/${to}/`;
  fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Moved — 2percent</title><meta name="robots" content="noindex"><link rel="canonical" href="${abs}"><meta http-equiv="refresh" content="0; url=${rel}"><script>location.replace(${JSON.stringify(rel)}+location.hash)</script></head><body><a href="${rel}">This page has moved.</a></body></html>\n`);
}
// Privacy policy: same header and footer as the other pages, static text from tools/privacy-content.html
{
  const body=fs.readFileSync(path.join(root,'tools','privacy-content.html'),'utf8');
  let html=page('Privacy policy — 2percent','How 2percent handles the personal data you send through this website.','https://www.2pctstudio.com/privacy/','../');
  html=html.replace('<main id="portfolio-content"></main>',`<main class="legal">\n${body}\n</main>`).replace(/<script src="\.\.\/portfolio\.js[^"]*"><\/script>/,'').replace(' class="is-active"','');
  fs.mkdirSync(path.join(root,'privacy'),{recursive:true});
  fs.writeFileSync(path.join(root,'privacy','index.html'),html);
  urls.push('https://www.2pctstudio.com/privacy/');
}
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root,'sitemap.xml'),sitemap);
