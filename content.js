/*
  EDIT THIS FILE FIRST. It is the only place where portfolio content lives.

  CATEGORY
  - cover: image for the category (used on the Work page header and in sharing).
  - title, lead, capabilities, companies: category texts.

  PROJECT FIELDS (portfolioProject)
  Required:  title, company, slug, sector, summary, cover, image1, image2, image3
  Optional:
  - name:     'TruNuzzle'          short name shown on the homepage slider (instead of the company)
  - country:  'Australia'          shown on cards, in the index and on the project page
  - year:     '2025'               shown on the project page when filled in
  - featured: 1 … 6                shows the project in "Selected work" on the homepage,
                                   in this order. Leave it out to keep it off the homepage.
  - also:     ['events', 'print']  the project also shows under these disciplines
                                   filters. Its page address stays in the category
                                   where it is written.
  - more:     ['images/x-04.webp', 'images/x-05.webp']
                                   any number of extra images below image3

  Projects whose cover is still a numbered placeholder SVG (01.svg … 06.svg)
  are hidden everywhere until a real image is added.
  After changing a slug or adding a project, run: node tools/generate-pages.mjs
*/

const portfolioProject = ({ title, name, company, slug, sector, summary, cover, image1, image2, image3, country, year, featured, also = [], more = [] }) => ({
  title,
  name,
  company,
  slug,
  sector,
  summary,
  country,
  year,
  featured,
  also,
  coverSrc: cover,
  src: image1,
  gallery: [image2, image3, ...more].filter(Boolean).map((src, i) => ({ src, alt: `${title} — project image ${String(i + 2).padStart(2, '0')}` })),
  position: 'center',
  fit: 'contain'
});

window.SITE_CONTENT = {
  brand: {
    name: '2percent',
    logo: 'images/site/studio-logo.svg',
    email: 'design@2pctstudio.com'
  },
  categories: {
    branding: {
      index: '01 / 06',
      title: 'Brand & Identity',
          companies: ['Rosenstein', 'TruNuzzle', "Al Shira'aa", 'Innosoft', 'hfp', 'quop', 'EasyFirma', 'Night of the Angels'],
      lead: 'We help businesses become more recognisable, consistent and easier to trust across every customer touchpoint.',
      capabilities: ['Brand strategy & positioning', 'Visual identity systems', 'Art direction', 'Brand guidelines & rollout'],
          cover: { src: 'images/category-covers/branding.webp', alt: 'Brand & Identity category cover', position: 'center', fit: 'cover' },
      rows: [2, 1, 2],
      images: [
        portfolioProject({
          title: 'Rosenstein', company: 'Rosenstein Edelmetallhandel', slug: 'rosenstein', name: 'Rosenstein', country: 'Germany', featured: 5,
          sector: 'Precious Metals · Gold & Bullion Trading',
          summary: 'A brand identity for Rosenstein Edelmetallhandel, a dealer in gold and precious metals. A sculpted gold rose and a classic serif wordmark carry the brand’s promise of value, permanence and trust. A restrained palette of classic gold, graphite black and pure white extends the identity across the storefront, minted bar packaging, stationery and brand guidelines.',
          cover: 'images/branding/rosenstein-cover.webp',
            image1: 'images/branding/rosenstein-01.webp',
            image2: 'images/branding/rosenstein-02.webp',
            image3: 'images/branding/rosenstein-03.webp',
            more: ['images/branding/rosenstein-04.webp', 'images/branding/rosenstein-05.webp', 'images/branding/rosenstein-06.webp']
        }),
        portfolioProject({
          title: "Al Shira'aa", company: "Al Shira'aa", slug: 'al-shiraa', also: ['events'], country: 'United Arab Emirates', featured: 1,
          sector: 'Equestrian Sport · International Events · Brand & Event Design',
          summary: "Al Shira’aa was founded by HH Sheikha Fatima bint Hazza bin Zayed Al Nahyan to support and promote equestrian sport in the UAE and around the world. Today it brings together Al Shira’aa Stables, breeding farms in the UAE and Europe, the Al Shira’aa International Horse Show in Abu Dhabi and the Al Shira’aa Tour, which carries the name to historic venues such as the Hickstead Derby, title-sponsored by Al Shira’aa since 2017. For more than ten years we have been the brand’s design partner, building a high-end visual language for everything it touches: the diamond show emblem and the tour identity, arena walls and fences, wayfinding, the Hall of Fame, VIP hospitality, accreditation, invitations, staff apparel, prizes and social media. Shown here is the 9th Al Shira’aa International Horse Show, held in January 2026 at Al Forsan International Sports Resort in Abu Dhabi, where the whole system comes together across the venue.",
          cover: 'images/branding/al-shiraa-cover.webp',
            image1: 'images/branding/al-shiraa-01.webp',
            image2: 'images/branding/al-shiraa-02.webp',
            image3: 'images/branding/al-shiraa-03.webp',
            more: ['images/branding/al-shiraa-04.webp', 'images/branding/al-shiraa-05.webp', 'images/branding/al-shiraa-06.webp', 'images/branding/al-shiraa-07.webp', 'images/branding/al-shiraa-08.webp', 'images/branding/al-shiraa-09.webp', 'images/branding/al-shiraa-10.webp', 'images/branding/al-shiraa-11.webp', 'images/branding/al-shiraa-12.webp', 'images/branding/al-shiraa-13.webp', 'images/branding/al-shiraa-14.webp', 'images/branding/al-shiraa-15.webp', 'images/branding/al-shiraa-16.webp', 'images/branding/al-shiraa-17.webp', 'images/branding/al-shiraa-18.webp', 'images/branding/al-shiraa-19.webp', 'images/branding/al-shiraa-20.webp', 'images/branding/al-shiraa-21.webp', 'images/branding/al-shiraa-22.webp']
        }),
        portfolioProject({
          title: 'Innosoft', company: 'Innosoft', slug: 'innosoft', also: ['print'], country: 'Austria',
          sector: 'Telecommunications · VoIP · AI',
          summary: 'A brand system for Innosoft, a VoIP provider and telecom specialist from Tyrol serving businesses in Austria and Germany. A confident purple palette and a flowing line motif, inspired by sound and connection, carry the identity across billboards, brochures, in-store screens, signage, shopping bags, packaging, mailings and stationery.',
          cover: 'images/branding/innosoft-cover.webp',
            image1: 'images/branding/innosoft-01.webp',
            image2: 'images/branding/innosoft-02.webp',
            image3: 'images/branding/innosoft-03.webp',
            more: ['images/branding/innosoft-04.webp', 'images/branding/innosoft-05.webp', 'images/branding/innosoft-06.webp', 'images/branding/innosoft-07.webp', 'images/branding/innosoft-08.webp', 'images/branding/innosoft-09.webp', 'images/branding/innosoft-10.webp', 'images/branding/innosoft-11.webp', 'images/branding/innosoft-12.webp', 'images/branding/innosoft-13.webp', 'images/branding/innosoft-14.webp']
        }),
        portfolioProject({
          title: 'hfp', company: 'hfp Informationssysteme', slug: 'hfp', also: ['print'], country: 'Germany',
          sector: 'Software · Audit & Impact Management',
          summary: 'A corporate design for hfp, a German software house that has been building management information systems for over 25 years. Under the line “Created for Impact”, a violet palette with a lime-green accent, one typeface and the arrow signet form a clear, consistent system. It carries the company from business cards, career flyers and anniversary certificates to product brochures, roll-ups and banner flags, the corporate presentation and a customer case study. A set of web infographics explains complex software in a single glance, and the openAnalyzer product line gets its own digital campaign.',
          cover: 'images/branding/hfp-cover.webp',
            image1: 'images/branding/hfp-01.webp',
            image2: 'images/branding/hfp-02.webp',
            image3: 'images/branding/hfp-03.webp',
            more: ['images/branding/hfp-04.webp', 'images/branding/hfp-05.webp', 'images/branding/hfp-06.webp', 'images/branding/hfp-07.webp', 'images/branding/hfp-08.webp', 'images/branding/hfp-09.webp', 'images/branding/hfp-10.webp', 'images/branding/hfp-11.webp']
        }),
        portfolioProject({
          title: 'quop', company: 'quop', slug: 'quop', also: ['events'], country: 'Germany',
          sector: 'EdTech · Learning-Progress Diagnostics',
          summary: 'A friendly, clear brand world for quop, a web-based learning-progress diagnostic for reading and maths in primary schools, developed with the University of Münster and used across several German federal states. The design has to win the trust of teachers and education ministries while staying light and playful for the children who use it. Built on the quop green, a graphite grey and a hand-drawn school-doodle pattern, the system runs through the product brochure, the trade-fair booth for didacta, banner flags, screen layouts for teachers and the “Viel Erfolg beim Quoppen!” gummy-bear bags handed out at schools and fairs.',
          cover: 'images/branding/quop-cover.webp',
            image1: 'images/branding/quop-01.webp',
            image2: 'images/branding/quop-02.webp',
            image3: 'images/branding/quop-03.webp',
            more: ['images/branding/quop-04.webp', 'images/branding/quop-05.webp', 'images/branding/quop-06.webp', 'images/branding/quop-07.webp']
        }),
        
        portfolioProject({
            title: 'Night of the Angels', company: 'Night of the Angels', slug: 'night-of-the-angels', country: 'Bulgaria',
            sector: 'Charity & Social Impact',
            summary: 'A heartfelt brand identity created for Night of the Angels, a Bulgarian charitable foundation bringing together people, businesses and volunteers in support of life-changing causes. The visual direction balances warmth, hope and emotional connection, giving the initiative a recognisable identity that can unite its community across campaigns and events.',
            cover: 'images/branding/noa-cover.webp', image1: 'images/branding/noa-01.webp', image2: 'images/branding/noa-02.webp', image3: 'images/branding/noa-03.webp'
        })
        ,
        portfolioProject({
          title: 'EasyFirma', company: 'EasyFirma', slug: 'easyfirma', also: ['packaging', 'print', 'events', 'web'], country: 'Germany · Austria · Switzerland',
          sector: 'Business Software · Brand, Packaging, Web & App',
          summary: 'Brand, packaging, website and app design for EasyFirma, an invoicing programme for small companies, freelancers and tradespeople in Germany, Austria and Switzerland. One consistent system, built on the cube symbol and a palette of navy, easy blue and signal orange, runs from the brand guide to the Standard, Premium and Ultimate boxes, the presentation folder, a backlit trade-fair stand and roll-up banners. Online, the website and shop let visitors compare the three versions at a glance and buy in a few clicks, while the EasyFirma AI web app brings customers, products, invoices and quotes into one calm layout with an AI prompt bar and a guided four-step invoice flow, on desktop and mobile.',
          cover: 'images/branding/easyfirma-cover.webp',
            image1: 'images/branding/easyfirma-02.webp',
            image2: 'images/branding/easyfirma-03.webp',
            image3: 'images/branding/easyfirma-04.webp',
            more: ['images/branding/easyfirma-05.webp', 'images/branding/easyfirma-06.webp', 'images/branding/easyfirma-07.webp', 'images/branding/easyfirma-08.webp', 'images/branding/easyfirma-09.webp', 'images/branding/easyfirma-10.webp', 'images/branding/easyfirma-11.webp', 'images/branding/easyfirma-12.webp', 'images/branding/easyfirma-13.webp', 'images/branding/easyfirma-14.webp', 'images/branding/easyfirma-15.webp']
        })
      ]
    },

    campaigns: {
      index: '02 / 06',
      title: 'Campaigns & Content',
        companies: ['geopatra.ai'],
      lead: 'We turn important messages into focused visual ideas that earn attention and stay coherent across every channel.',
      capabilities: ['Creative direction', 'Key visuals & campaign systems', 'Social media & paid advertising', 'Outdoor graphics & vehicle wraps'],
      cover: { src: 'images/category-covers/campaigns.webp', alt: 'Campaigns & Content category cover', position: 'center', fit: 'cover' },
      rows: [1, 2, 2],
      images: [
        portfolioProject({ title: 'Geopatra Launch Campaign', company: 'geopatra.ai', slug: 'geopatra', name: 'Geopatra', country: 'Germany', also: ['web'], featured: 4, sector: 'AI Software · Marketing Technology', summary: 'A LinkedIn launch campaign for geopatra.ai, a tool that shows how visible a brand is in AI-generated search answers. Each post turns one product feature, from the GEO audit to the AI visibility score, into a clear, data-led visual with bold headlines on a dark violet background and a direct invitation to try the beta.', cover: 'images/web/cover-geopatra.webp', image1: 'images/web/geopatra-01.webp', image2: 'images/web/geopatra-02.webp', image3: 'images/web/geopatra-03.webp' })
      ]
    },

    packaging: {
      index: '03 / 06',
      title: 'Packaging',
        companies: ['MTEXX', 'TruNuzzle', 'Nourish & Purr', 'Soma Functionals', 'Energized Health', 'Green Valley Herbal Tea', 'The West Winds Distillers', 'Everton Hills Estate'],
      lead: 'We help products communicate their value, stand out in the right way and remain consistent across the entire range.',
      capabilities: ['Packaging concepts', 'Label systems', 'Product ranges', 'Production-ready artwork'],
        cover: { src: 'images/category-covers/packaging.webp', alt: 'Packaging category cover', position: 'center', fit: 'cover' },
      rows: [2, 2, 1],
      images: [
        portfolioProject({
            title: 'MTEXX Advent Calendar', company: 'MTEXX', slug: 'mtexx-advent-calendar', name: 'MTEXX', country: 'Germany', featured: 6,
            sector: 'IT Services · Corporate Gifts',
            summary: 'A corporate advent calendar for IT service provider MTEXX. Behind 24 chocolate doors, each day introduces a part of the company’s services through clear outline icons and short messages, set in the brand’s dark grey and signature lime green. A software-window frame, a festive greeting on the back and a QR code linking to the MTEXX website turn a seasonal gift into a playful brand touchpoint.',
            cover: 'images/packaging/mtexx-advent-calendar-cover.webp', image1: 'images/packaging/mtexx-advent-calendar-01.webp', image2: 'images/packaging/mtexx-advent-calendar-02.webp', image3: 'images/packaging/mtexx-advent-calendar-03.webp'
        }),
        portfolioProject({
            title: 'TruNuzzle Dog Calming Chews', company: 'The TruNuzzle Company LLC', slug: 'trunuzzle-dog-calming-chews', name: 'TruNuzzle', featured: 2, country: 'United States', also: ['branding'],
            sector: 'Pet Wellness · Dog Supplements',
            summary: 'Packaging for TruNuzzle, a new US brand of premium calming chews that help dogs relax during travel, thunderstorms, vet visits and everyday stress. Working with the brand’s logo, we built the label around a warm plum and calming pink palette, a sleeping poodle with an eye mask as the key design element and a bold, friendly title set in Barlow Condensed. The manufacturer’s technical template was turned into a clean, premium layout with clear product facts, directions and warnings, and the system extends easily into further colourways for future products.',
            cover: 'images/packaging/trunuzzle-cover.webp',
            image1: 'images/packaging/trunuzzle-01.webp',
            image2: 'images/packaging/trunuzzle-02.webp',
            image3: 'images/packaging/trunuzzle-03.webp',
            more: ['images/packaging/trunuzzle-04.webp', 'images/packaging/trunuzzle-05.webp', 'images/packaging/trunuzzle-06.webp']
        }),
        portfolioProject({
            title: 'Daily Vitality', company: 'Nourish & Purr', slug: 'nourish-purr-daily-vitality', country: 'United States',
            sector: 'Pet Wellness · Animal Nutrition',
            summary: 'Packaging design for a modern cat wellness brand offering vet-formulated functional treats. The visual system combines playful typography, distinctive cat imagery and clear benefit communication to create packaging that feels smart, confident and approachable.',
            cover: 'images/packaging/cover-nourish.webp', image1: 'images/packaging/nourish-01.webp', image2: 'images/packaging/nourish-02.webp', image3: 'images/packaging/nourish-03.webp'
        }),
        portfolioProject({
            title: 'FOCUS Adaptogenic Mushroom Coffee', company: 'Soma Functionals', slug: 'soma-focus-mushroom-coffee', name: 'Soma', country: 'Australia', featured: 9,
            sector: 'Functional Beverages',
            summary: 'A sophisticated packaging concept for a premium functional coffee combining single-origin ground coffee with medicinal mushrooms and adaptogens. The design balances refined typography and a minimal black-and-white aesthetic with hypnotic geometric side patterns, creating a distinctive identity that communicates focus, clarity and sustained energy. The packaging system was developed with future product variants and flavours in mind.',
            cover: 'images/packaging/cover-soma.webp', image1: 'images/packaging/soma-01.webp', image2: 'images/packaging/soma-02.webp', image3: 'images/packaging/soma-03.webp'
        }),
        portfolioProject({
            title: 'Cellular Miracle Mix', company: 'Energized Health', slug: 'cellular-miracle-mix', country: 'United States',
            sector: 'Health & Wellness · Physical Fitness',
            summary: 'A bold packaging system for Cellular Miracle Mix, a cellular support formula designed to promote vitality and overall well-being. Dynamic typography, strong visual hierarchy and energetic color contrasts create a confident and recognizable presence. Distinct color coding and ingredient imagery differentiate each flavor while maintaining a consistent identity across the complete product range.',
            cover: 'images/packaging/cover-miracle.webp', image1: 'images/packaging/miracle-01.webp', image2: 'images/packaging/miracle-02.webp', image3: 'images/packaging/miracle-03.webp'
        }),
        portfolioProject({
            title: 'Herbal Tea Sampler Gift Set', company: 'Green Valley Herbal Tea Company', slug: 'green-valley-herbal-tea', country: 'United States',
            sector: 'Food & Beverage · Organic Retail',
            summary: 'A complete packaging concept for Green Valley Herbal Tea Company’s organic tea sampler gift set. The design combines delicate botanical details, watercolor mountain scenery and a warm natural colour palette inspired by the teas’ Colorado origin. Individual colour-coded envelopes make each blend easy to identify, while the premium gift box brings the collection together in a calm, refined and cohesive presentation.',
            cover: 'images/packaging/cover-green-valley.webp', image1: 'images/packaging/green-valley-01.webp', image2: 'images/packaging/green-valley-02.webp', image3: 'images/packaging/green-valley-03.webp'
        }),
        portfolioProject({
            title: 'West Winds 12 Year Old Single Malt Whisky', company: 'The West Winds Distillers', slug: 'west-winds-single-malt', country: 'Australia',
            sector: 'Food & Drink',
            summary: 'A premium label design for a limited-edition Australian 12 Year Old Single Malt Whisky matured in bourbon casks. The intricate die-cut composition combines rich charcoal tones, copper detailing and expressive typography to communicate rarity, craftsmanship and provenance. Embossed elements, metallic finishes and individually numbered details create a tactile, collectible presentation while allowing the whisky itself to remain the visual focus.',
            cover: 'images/packaging/cover-west-winds.webp', image1: 'images/packaging/west-winds-01.webp', image2: 'images/packaging/west-winds-02.webp', image3: 'images/packaging/west-winds-03.webp'
        }),
        portfolioProject({
            title: 'Single Vineyard Nebbiolo', company: 'Everton Hills Estate', slug: 'everton-hills-nebbiolo', name: 'Everton Hills', country: 'Australia', featured: 8,
            sector: 'Wine & Spirits',
            summary: 'A distinctive label design created for the first release of Everton Hills Estate’s Single Vineyard Nebbiolo from Beechworth, Australia. The concept combines layered textured papers, torn edges and refined gold detailing to express the vineyard’s heritage through a contemporary and unexpected visual language. The warm natural palette and tactile materials reinforce the wine’s premium positioning, while the unconventional label construction gives the bottle a memorable presence on shelf.',
            cover: 'images/packaging/cover-everton-hills.webp', image1: 'images/packaging/everton-hills-01.webp', image2: 'images/packaging/everton-hills-02.webp', image3: 'images/packaging/everton-hills-03.webp'
        })
      ]
    },

    web: {
      index: '04 / 06',
      title: 'Web & Digital Design',
      companies: ['Glutenfreies Brotlabor', 'EasyFirma', 'geopatra.ai', 'Touchstone Homes', 'XFLOOW', 'FireCircle', 'Experienza', 'ScrumBuddy'],
      lead: 'We make businesses easier to understand, trust and act on through clear, intuitive digital design.',
      capabilities: ['Website design', 'Landing pages', 'E-commerce visuals', 'UI design'],
        cover: { src: 'images/category-covers/web.webp', alt: 'Web & Digital Design category cover', position: 'center', fit: 'cover' },
      rows: [2, 1, 2],
      images: [
          portfolioProject({ title: 'Glutenfreies Brotlabor', company: 'Glutenfreies Brotlabor', slug: 'brotlabor', country: 'Germany', sector: 'Food & Baking · Recipe Platform', summary: 'A recipe and knowledge website for Glutenfreies Brotlabor, a German baking blog where gluten-free breads are developed, tested and explained step by step. The site is organised into four clear areas: Recipes, Ingredients, Baking Practice and a Bread Emergency Room for common baking problems. A warm, editorial look in brown, caramel and gold, the Lora serif and handwritten notes from real baking trials, plus a custom icon set, give the content a personal, trustworthy feel. Recipes are split into three phases with ingredient tables, nutrition values and cost per loaf, and every page works just as well on a phone in the kitchen as on a desktop.', cover: 'images/web/cover-brotlabor.webp', image1: 'images/web/brotlabor-01.webp', image2: 'images/web/brotlabor-02.webp', image3: 'images/web/brotlabor-03.webp', more: ['images/web/brotlabor-04.webp', 'images/web/brotlabor-05.webp', 'images/web/brotlabor-06.webp', 'images/web/brotlabor-07.webp', 'images/web/brotlabor-08.webp', 'images/web/brotlabor-09.webp'] }),
          portfolioProject({ title: 'Touchstone Homes', company: 'Touchstone Homes', slug: 'touchstone-homes', featured: 3, country: 'United States', sector: 'Luxury Construction · Residential Development', summary: 'A refined website for Touchstone Homes, a California-based developer of architecturally significant residences for private clients. The design combines immersive architectural photography, spacious layouts, elegant typography, and restrained navigation to communicate exclusivity, precision, and uncompromising craftsmanship across both desktop and mobile experiences.', cover: 'images/web/cover-touch-stone-homes.webp', image1: 'images/web/touch-stone-homes-01.webp', image2: 'images/web/touch-stone-homes-02.webp', image3: 'images/web/touch-stone-homes-03.webp' }),
          portfolioProject({ title: 'XFLOOW', company: 'XFLOOW', slug: 'xfloow', country: 'United States', sector: 'Water Sports · Sports Technology', summary: 'A modern, immersive website concept for XFLOOW—an innovative electric foil assist system designed to make foiling more accessible, flexible, and enjoyable. The digital experience combines dynamic watersports photography, technical product information, community-focused content, and a distinctive visual system inspired by the ocean and movement.', cover: 'images/web/cover-xfloow.webp', image1: 'images/web/xfloow-01.webp', image2: 'images/web/xfloow-02.webp', image3: 'images/web/xfloow-03.webp' }),
          portfolioProject({ title: 'FireCircle', company: 'FireCircle', slug: 'firecircle', country: 'Germany', sector: 'Firefighting · Training Software', summary: 'A modern website designed to present FireCircle’s software solutions for fire departments, training providers, and public safety organizations. The experience combines strong firefighting imagery, clear product and service information, structured user-focused content, and prominent calls to action—guiding visitors toward software presentations, seminar offerings, and direct contact with the FireCircle team.', cover: 'images/web/cover-fire-circles.webp', image1: 'images/web/fire-circles-01.webp', image2: 'images/web/fire-circles-02.webp', image3: 'images/web/fire-circles-03.webp' }),
          portfolioProject({ title: 'Experienza', company: 'Experienza', slug: 'experienza', country: 'United States · Mexico', sector: 'Travel & Tourism · Digital Services', summary: 'A mobile app design for discovering and booking travel experiences. The interface guides users from browsing destinations and excursions through trip details, date selection, and payment. Clear navigation, destination photography, and a restrained teal palette keep the focus on the places and experiences users can explore.', cover: 'images/web/cover-tuexperiencia.webp', image1: 'images/web/tuexperiencia-01.webp', image2: 'images/web/tuexperiencia-02.webp', image3: 'images/web/tuexperiencia-03.webp' }),
          portfolioProject({ title: 'ScrumBuddy', company: 'ScrumBuddy', slug: 'scrumbuddy', country: 'United States', sector: 'Software · Project Management', summary: 'A website design for ScrumBuddy, an AI-powered tool that helps agile teams refine requirements, estimate work, and improve collaboration. The visual direction pairs a dark violet palette and expressive typography with product previews, feature illustrations, and clear calls to action, making a detailed software offering easier to explore.', cover: 'images/web/cover-scrumbuddy.webp', image1: 'images/web/scrumbuddy-01.webp', image2: 'images/web/scrumbuddy-02.webp', image3: 'images/web/scrumbuddy-03.webp' })
      ]
    },

    print: {
      index: '05 / 06',
      title: 'Editorial & Print',
        companies: ['Katja Holzhey', 'Schubert System Elektronik', 'Marienfelder Grill Haus', 'Heinze', 'Fonte Drinks', 'Kunstrasen König', 'The Road Assistor', 'Disruptive Production', 'Maverick Property Group'],
      lead: 'We transform complex information into clear, structured communication that people can understand and act on.',
        capabilities: ['Publications, brochures & catalogues', 'Brochures & sales materials', 'Presentations & pitch decks', 'Editorial systems & templates', 'Print production & artwork'],
        cover: { src: 'images/category-covers/print.webp', alt: 'Editorial & Print category cover', position: 'center', fit: 'cover' },
      rows: [2, 1, 2],
      images: [
          portfolioProject({
            title: 'Katja Holzhey', company: 'Holzhey-Consulting GmbH', slug: 'katja-holzhey', country: 'Germany', also: ['events'],
            sector: 'Business Coaching & Mentoring',
            summary: 'Print and event design for business coach Katja Holzhey, who helps small and mid-sized companies get out of the daily grind and grow with more freedom. Working within her existing identity of scarlet and signal red, Neuzeit Grotesk and the bracket motif, we designed a mentoring booklet and Mastermind invitations finished in silver hot foil. The work also covers roll-ups, a backlit trade-fair wall, a promotion counter, beach flags, office signage, stationery and a series of more than 30 illustrated learning cards on leadership, mindset and processes.',
            cover: 'images/print/katja-holzhey-cover.webp',
            image1: 'images/print/katja-holzhey-01.webp',
            image2: 'images/print/katja-holzhey-02.webp',
            image3: 'images/print/katja-holzhey-03.webp',
            more: ['images/print/katja-holzhey-04.webp', 'images/print/katja-holzhey-05.webp', 'images/print/katja-holzhey-06.webp', 'images/print/katja-holzhey-07.webp', 'images/print/katja-holzhey-08.webp', 'images/print/katja-holzhey-09.webp', 'images/print/katja-holzhey-10.webp', 'images/print/katja-holzhey-11.webp', 'images/print/katja-holzhey-12.webp', 'images/print/katja-holzhey-13.webp']
        }),
          portfolioProject({
            title: 'Schubert Power Monitoring', company: 'Schubert System Elektronik GmbH', slug: 'schubert-power-monitoring', country: 'Germany', also: ['events'],
            sector: 'Industrial Electronics · Brochure & Trade-Fair Design',
            summary: 'Launch materials for Power Monitoring, an industrial system that watches machine tools while they cut and spots wear, breakage and process faults in real time. Working within Schubert’s corporate design of deep navy, Schubert blue and Helvetica Neue, we designed a DIN-long trifold brochure that explains the product in plain steps, from what it does to how the DPU system connects to the machine. For the Embedded HMI Computing range we created a backlit trade-fair wall and a matching promotion counter that present components, industrial computers and custom systems as one clear journey.',
            cover: 'images/print/schubert-cover.webp',
            image1: 'images/print/schubert-01.webp',
            image2: 'images/print/schubert-02.webp',
            image3: 'images/print/schubert-03.webp',
            more: ['images/print/schubert-04.webp']
        }),
          portfolioProject({
            title: 'Marienfelder Grill Haus', company: 'Marienfelder Grill Haus', slug: 'marienfelder-grill-haus', name: 'Marienfelder', country: 'Germany',
            sector: 'Gastronomy · Restaurant Print',
            summary: 'A print system for Marienfelder Grill Haus, a döner and grill restaurant in Berlin. One bold look in deep purple and warm gold, on a natural paper texture, runs through every piece a guest picks up: a two-sided A3 menu with clear food categories and allergen information, an A6 loyalty card that rewards every tenth döner, and a DIN-long flyer for weekly offers. Together they make the restaurant easy to recognise, easy to order from and easy to come back to.',
            cover: 'images/print/marienfelder-cover.webp',
            image1: 'images/print/marienfelder-01.webp',
            image2: 'images/print/marienfelder-02.webp',
            image3: 'images/print/marienfelder-03.webp'
        }),
          portfolioProject({ title: 'Architects’ Darling 2026', company: 'Heinze', slug: 'architects-darling-2026', country: 'Germany', sector: 'Art Direction · Invitation Design · Print Production', summary: 'A premium multi-panel invitation designed for Architects’ Darling 2026. The concept combines golden light effects, minimalist typography, and dramatic black contrasts, transforming the event programme into an elegant and memorable print experience.', cover: 'images/print/cover-darling.webp', image1: 'images/print/darling-01.webp', image2: 'images/print/darling-02.webp', image3: 'images/print/darling-03.webp' }),
          portfolioProject({ title: 'Fonte Drinks', company: 'Fonte Drinks AG', slug: 'fonte-drinks', country: 'Switzerland', sector: 'Beverage Brand', summary: 'A vibrant recipe booklet designed for FONTE to showcase its range of specialty beverage concentrates, syrups and latte blends. The project combines clear preparation instructions, bold product photography and a structured editorial layout. The result is an engaging and easy-to-use presentation that reflects the brand’s playful, contemporary and handcrafted identity.', cover: 'images/print/cover-fonte.webp', image1: 'images/print/fonte-01.webp', image2: 'images/print/fonte-02.webp', image3: 'images/print/fonte-03.webp' }),
          portfolioProject({ title: 'Kunstrasen König', company: 'Kunstrasen König', slug: 'kunstrasen-konig', country: 'Germany', sector: 'Home & Garden · Landscape Design', summary: 'A premium product catalogue created for Kunstrasen König, a German specialist in artificial grass solutions. The editorial concept combines lifestyle photography, structured product information and a fresh green-and-white visual language to communicate quality, comfort and effortless outdoor living.', cover: 'images/print/cover-konig.webp', image1: 'images/print/konig-01.webp', image2: 'images/print/konig-02.webp', image3: 'images/print/konig-03.webp' }),
          portfolioProject({ title: 'Assistor', company: 'AssistRoute', slug: 'road-assistor', country: 'United States', sector: 'Digital Marketplace · Automotive Services', summary: 'An illustrated online infographic created for The Road Assistor—a business-listing platform connecting motorists directly with independent roadside assistance providers. The design uses bold typography, colorful cityscapes and road-inspired graphics to transform a complex range of services into a clear and engaging visual journey.', cover: 'images/print/cover-assistor.webp', image1: 'images/print/assistor-01.webp', image2: 'images/print/assistor-02.webp', image3: 'images/print/assistor-03.webp' }),
          portfolioProject({ title: 'En Mode Avion', company: 'Disruptive Production', slug: 'en-mode-avion', country: 'France', sector: 'Film & Entertainment', summary: 'Poster design for En Mode Avion, an independent documentary following a journey across the Pyrenees. The artwork combines the protagonist and mountain landscape to express solitude, freedom and inner transformation.', cover: 'images/print/cover-avion.webp', image1: 'images/print/avion-01.webp', image2: 'images/print/avion-02.webp', image3: 'images/print/avion-03.webp' }),
          portfolioProject({ title: 'Maverick', company: 'Maverick Property Group', slug: 'maverick', country: 'United States', sector: 'Real Estate Investment · Property Management', summary: 'A clean and sophisticated investor presentation developed for Maverick Property Group—a hands-on multifamily real estate investment firm based in Minnesota. The deck presents the company’s investment strategy, operational model, track record and value-creation approach through strong typography, structured layouts, financial graphics and a visually engaging renovation case study.', cover: 'images/print/cover-maverick.webp', image1: 'images/print/maverick-01.webp', image2: 'images/print/maverick-02.webp', image3: 'images/print/maverick-03.webp' })
      ]
    },

    events: {
      index: '06 / 06',
      title: 'Events & Large Format',
      companies: ['Al Ain Equestrian Festival', 'EasyFirma', 'Schubert System Elektronik', 'Endless Summer Cruisin’'],
      lead: 'We create a clear and coordinated visual presence across events, exhibitions and the physical spaces around them.',
      capabilities: ['Event visual systems', 'Exhibition & spatial graphics', 'Signage & LED screens', 'Invitations & large-format production'],
        cover: { src: 'images/category-covers/events.webp', alt: 'Events & Large Format category cover', position: 'center', fit: 'cover' },
      rows: [1, 2, 2],
      images: [
        portfolioProject({
          title: 'Al Ain Equestrian Festival', company: 'Al Ain Equestrian Festival', slug: 'al-ain-equestrian-festival', name: 'Al Ain Equestrian Festival', also: ['branding'], country: 'United Arab Emirates', featured: 7,
          sector: 'Equestrian Sport · International Events · Event Branding',
          summary: 'A complete event identity for the Al Ain Equestrian Festival at Al Mubazzarah Park, held at the foot of Jebel Hafeet. A gold horse-and-fortress emblem, deep festival purple and a crenellated border pattern inspired by Al Ain’s historic forts carry the festival across every touchpoint: entrance flags, wayfinding signage, accreditation, staff apparel and merchandise, and a weekly social media campaign.',
          cover: 'images/events/al-ain-festival-cover.webp',
            image1: 'images/events/al-ain-festival-01.webp',
            image2: 'images/events/al-ain-festival-02.webp',
            image3: 'images/events/al-ain-festival-03.webp',
            more: ['images/events/al-ain-festival-04.webp', 'images/events/al-ain-festival-05.webp', 'images/events/al-ain-festival-06.webp', 'images/events/al-ain-festival-07.webp']
        }),
        portfolioProject({
          title: 'Endless Summer Cruisin’', company: 'Endless Summer Cruisin’', slug: 'endless-summer-cruisin', name: 'Endless Summer', also: ['print'], country: 'United States',
          sector: 'Classic Car Event · Event Merchandise · Apparel Design',
          summary: 'Event T-shirt for the 30th Endless Summer Cruisin’, the classic car weekend in Ocean City, Maryland. A setting sun, palm trees and a surfboard frame the flowing script, with a turquoise convertible cruising past and a bold, compact block for the date and place. The limited palette of black, sunset orange and turquoise keeps it clear from a distance and easy to screen print. The result is a souvenir people actually want to wear long after the weekend is over.',
          cover: 'images/events/endless-summer-cover.webp',
            image1: 'images/events/endless-summer-01.webp',
            image2: 'images/events/endless-summer-02.webp',
            image3: 'images/events/endless-summer-03.webp'
        }),
      ]
    }
  }
};
