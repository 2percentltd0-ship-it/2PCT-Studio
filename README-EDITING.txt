2 PERCENT WEBSITE — EDITING GUIDE

OFFLINE USE
- Extract the complete ZIP archive first.
- Open index.html in Chrome, Edge or Firefox. Keep the folder structure unchanged.
- Google fonts need internet; without it the browser uses a similar fallback font.

THE FILES
- content.js     all portfolio content: categories, projects, images, email
- content.de.js  German texts for the /de/ version (categories, projects, countries)
- index.html     homepage texts (hero, section headings, How we work, contact)
- styles.css     all colours, spacing, typography and layouts (one file for every page)
- site.js        shared behaviour: header, menu, colour transitions, reveals, email copy
- home.js        builds the Selected work slider from content.js
- portfolio.js   builds the Projects page, discipline pages and project pages from content.js
- portfolio-template.html + tools/generate-pages.mjs   create the pages inside /work

SITE STRUCTURE
- Homepage: Hero → Selected work (sideways slider) → How we work → Contact
- Projects page (work/index.html): every project, with filter buttons per discipline.
  Filters switch instantly without reloading and jump to the top of the page.
- Discipline pages (work/packaging/ etc.): the same page with that filter already on
- Project pages: text and details stay on the left while the images scroll on the right;
  below: three more projects, previous / next links and a Start a project band

ADDING OR EDITING A PROJECT (content.js)
Required fields:
  title, company, slug, sector, summary, cover, image1, image2, image3
Optional fields:
  country: 'Australia'        shown on cards and on the project page
  featured: 1                 puts the project in the homepage slider.
                              Use 1 to 6 for the order. Remove it to take it off.
  more: ['images/packaging/west-winds-04.webp', 'images/packaging/west-winds-05.webp']
                              any number of extra images under image3

Then add the German text for the same slug in content.de.js
(title only if the German name differs, sector, summary).

After adding a project or changing a slug, run:  node tools/generate-pages.mjs

LOGO COLLECTIONS (Logo Marks, Mascots & Characters)
- Both live under Brand & Identity in content.js as projects with a `logos` list.
- Only the two collection cards show on the Projects page. Inside, a grid of tiles;
  each tile opens the logo's own page (same layout as a project: text left, slides
  right, more logos from the same collection below). Address, e.g.
  /work/branding/logo-marks/getyourdrive/
- Adding a logo: put its images in images/logos/ and add ONE line to the list:
    { name: 'GetYourDrive', slug: 'getyourdrive', sector: 'Automotive marketplace', sectorDe: 'Automobil-Marktplatz' },
  Images, named after the slug:
    getyourdrive-tile.webp          1200 × 1200  grid tile (logo on #F1F4F5)
    getyourdrive-01/02/03.webp      1600 × 1200  1 hero on brand colour,
                                                 2 light | reverse, 3 symbol + colours
  Optional: country: 'Austria', slides: 4 (more or fewer slides), hidden: true
- The card on the Projects page builds itself from the first five tiles plus the count,
  so a new logo needs no new cover. After adding a logo, run node tools/generate-pages.mjs
  (as for projects) so its page is created.

MY PICKS (♡)
- Visitors tap ♡ on any project or logo (on the cards and on the pages). A small
  ♡ counter appears in the header and leads to the contact form, where the picks are
  listed with pictures; they can remove any with ×.
- The picks are kept in the visitor's own browser (nothing is stored on a server).
  When the form is sent, they arrive in your email as "liked_projects": one line per
  pick with its name and link. After sending, the list is cleared.
- Code: shortlist.js (loaded on every page after site.js).

PLACEHOLDER IMAGES
- Projects whose cover is still a numbered placeholder (01.svg … 06.svg) are hidden
  everywhere: homepage, Projects page, filters and "next project" links.
- As soon as you put a real cover image in, the project appears automatically.
- A discipline with no real projects yet disappears from the filter buttons.

HOMEPAGE
- Selected work: projects with a featured number, in that order (6 is a good amount).
  On wide screens the section pins and the cards move sideways while you scroll;
  on phones it is a swipeable row.
- Colour transitions: each homepage section has data-tone="paper | deep | ice | signal".
  The colours for each tone are in TONES in site.js.

DESIGN RULES
- One corner radius for everything: --radius (4px) at the top of styles.css.
- Three kinds of action: .button (filled burgundy, main action), .button.button-outline
  (outline, secondary action) and .arrow-link (text + arrow, inside text only).
- Hero (desktop only): a grid of 100 squares, two in burgundy. A wave rolls towards the
  two burgundy squares, they pulse and move to a new spot; the pointer leaves a short
  trail. Timing is in the grid part of home.js.
- Pages fade in softly when they open.

RECOMMENDED IMAGE SIZES
- Covers: 1600 × 1200 px (4:3). Covers are cropped to 4:3 on cards, so keep the
  product roughly centred.
- Project images: 1600–2400 px wide; their natural proportions are kept.

LANGUAGES (English and German)
- English is the default and lives at the site root. German lives under /de/.
- EN / DE in the header switches to the same page in the other language.
- Homepage texts: index.html (English) and de/index.html (German). Change both.
- Projects, disciplines and project pages for both languages are created by
  node tools/generate-pages.mjs (from content.js and content.de.js).
- Privacy: tools/privacy-content.html (EN) and tools/privacy-content-de.html (DE)
  Legal notice / Impressum: tools/legal-en.html and tools/legal-de.html
- German addresses: /de/work/…, /de/datenschutz/, /de/impressum/

SHAREABLE LINKS
- Projects: https://www.2pctstudio.com/work/
- Category: https://www.2pctstudio.com/work/packaging/
- Project: https://www.2pctstudio.com/work/packaging/artisan-tea-packaging/

CONTACT
- Email: brand.email in content.js (design@2pctstudio.com). The copy button copies it.

LOGO
- images/site/studio-logo.svg, used in the header and footer through a CSS mask
  (the same file turns dark or white automatically).
- If the logo SVG changes, put the same SVG markup into images/site/studio-logo-data.js
  so the logo also shows when the site is opened offline.

No build tools are required. The website is plain HTML, CSS and JavaScript.

UPDATING THE LIVE SITE (browser cache)
- Every CSS and JS file is linked with a version number, e.g. styles.css?v=7.
- When you change a CSS or JS file, raise the number in index.html and in
  portfolio-template.html (find "?v=15", replace with "?v=16"), then run
  node tools/generate-pages.mjs. Visitors' browsers then load the new files
  instead of old saved copies.
