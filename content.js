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
  - instagram: 'cvetisto'          the client's Instagram handle, shown as a small
                                   link with an icon under the project details
  - more:     ['images/x-04.webp', 'images/x-05.webp']
                                   any number of extra images below image3

  LOGO COLLECTIONS ("Logo Marks", "Mascots & Characters" under Brand & Identity)
  A collection is a project with a `logos` list instead of image1–3. Its page shows
  a grid of tiles; a click opens that logo's short presentation.
  Adding a logo = one line in the list (newest or strongest first) + its images in
  images/logos/, named after the slug:
      <slug>-tile.webp   1200 × 1200   the grid tile
      <slug>-01.webp     1600 × 1200   presentation slides (01, 02, 03 …)
  Fields:  name, slug, sector   Optional: sectorDe, country, story, storyDe (short text
           shown above the slides), year,
           slides: 4  (if a logo has more or fewer than 3 slides),
           hidden: true  (keeps the line but takes the logo off the site)

  Projects whose cover is still a numbered placeholder SVG (01.svg … 06.svg)
  are hidden everywhere until a real image is added.
  After changing a slug or adding a project, run: node tools/generate-pages.mjs

  TESTIMONIALS (bottom of SITE_CONTENT)
  One entry per client quote. Shown in the "Kind words" band on the homepage and,
  when `project` is filled in, under that project's description (with links both ways).
  Fields:   quote, name, role
  Optional: project: 'trunuzzle-dog-calming-chews'   slug of the project it belongs to
            projects: ['al-shiraa', 'al-ain-equestrian-festival']
                                    several projects: the quote shows under each of them;
                                    the band links to the first one
            company: 'hfp'          only if there is no project (otherwise taken from it)
            logo: 'spacebrewery'    instead of a project: a logo from a logo collection
            quoteDe, roleDe         German text for /de/ (falls back to English)
            original: 'de'          the client wrote in German: /de/ shows quoteDe as written,
                                    English pages show the translation with a small note
            hidden: true            keeps the line but takes the quote off the site
            company: false          credit only the name: no company or country (client privacy)
*/

const portfolioProject = ({ title, name, company, slug, sector, summary, cover, image1, image2, image3, country, year, featured, instagram, also = [], more = [], logos }) => ({
  title,
  logos: logos && logos.filter(l => !l.hidden),
  name,
  company,
  slug,
  sector,
  summary,
  country,
  year,
  featured,
  instagram,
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
          companies: ['Rosenstein', 'Cvetisto', 'TruNuzzle', "Al Shira'aa", 'Innosoft', 'hfp', 'quop', 'EasyFirma', 'Night of the Angels'],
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
          title: 'Cvetisto', company: 'Cvetisto', slug: 'cvetisto', name: 'Cvetisto', country: 'Bulgaria', instagram: 'cvetisto',
          sector: 'Handmade Jewelry · Brand Identity',
          summary: 'A brand identity for Cvetisto, a small Bulgarian studio making playful handmade jewelry, slowly and with care, from peach and strawberry earrings to tiny croissants. A peacock in a circle became the main logo, the hand-lettered name with a little peacock crest the wordmark, and the crested letter O a mark for small details. One bold pink carries the brand onto everything a customer holds in their hands: tissue paper with three repeating patterns, a rubber stamp for kraft bags and thank-you cards, stickers for boxes and mailers, and gift boxes that make each order feel like a present.',
          cover: 'images/branding/cvetisto-cover.webp',
            image1: 'images/branding/cvetisto-01.webp',
            image2: 'images/branding/cvetisto-02.webp',
            image3: 'images/branding/cvetisto-03.webp',
            more: ['images/branding/cvetisto-04.webp', 'images/branding/cvetisto-05.webp', 'images/branding/cvetisto-06.webp']
        }),
        portfolioProject({
          title: "Al Shira'aa", company: "Al Shira'aa", slug: 'al-shiraa', also: ['events', 'campaigns'], country: 'United Arab Emirates', featured: 1,
          sector: 'Equestrian Sport · International Events · Brand & Event Design',
          summary: "Al Shira’aa was founded by HH Sheikha Fatima bint Hazza bin Zayed Al Nahyan to support and promote equestrian sport in the UAE and around the world. Today it brings together Al Shira’aa Stables, breeding farms in the UAE and Europe, the Al Shira’aa International Horse Show in Abu Dhabi and the Al Shira’aa Tour, which carries the name to historic venues such as the Hickstead Derby, title-sponsored by Al Shira’aa since 2017. For more than ten years we have been behind the brand’s design. We created the identity of the Al Shira’aa Tour and built a high-end visual language around the show’s diamond emblem that carries into everything it touches: arena walls and fences, wayfinding, the Hall of Fame, VIP hospitality, accreditation, invitations, staff apparel, prizes and social media. Shown here is the 9th Al Shira’aa International Horse Show, held in January 2026 at Al Forsan International Sports Resort in Abu Dhabi, where the whole system comes together across the venue.",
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
            more: ['images/branding/hfp-04.webp', 'images/branding/hfp-05.webp', 'images/branding/hfp-07.webp', 'images/branding/hfp-08.webp', 'images/branding/hfp-09.webp', 'images/branding/hfp-10.webp', 'images/branding/hfp-11.webp']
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
        }),
        portfolioProject({
          title: 'Logo Marks', company: 'Logo Marks', slug: 'logo-marks',
          sector: 'Logo design · Various industries',
          summary: 'A selection of logo marks we have designed for start-ups, shops, platforms and communities across Germany, Austria and Switzerland. Each one solves a real business problem and is shown the same way: the mark in its brand colours, on light and dark, and its named colour palette.',
          cover: 'images/logos/logo-marks-cover.webp',
          logos: [
            { name: 'Geldbildung.at', slug: 'geldbildung', sector: 'Financial planning advice', sectorDe: 'Finanz-Vorsorgeberatung', country: 'Austria', story: 'We gave an Austrian financial planning practice a mark that earns trust at first glance. Two G\'s turn into each other inside one circle, a quiet symbol for money that grows when you understand it. Black and coin gold keep it calm and serious, from the business card to the website.', storyDe: 'Für eine österreichische Finanz-Vorsorgeberatung haben wir ein Zeichen geschaffen, das auf den ersten Blick Vertrauen weckt. Zwei G greifen in einem Kreis ineinander, ein ruhiges Symbol für Geld, das wächst, wenn man es versteht. Schwarz und Münzgold halten es seriös, von der Visitenkarte bis zur Website.' },
            { name: 'GetYourDrive', slug: 'getyourdrive', sector: 'Car leasing comparison', sectorDe: 'Leasing-Vergleichsportal', country: 'Germany', story: 'For a car leasing comparison platform we built a symbol that is recognisable without the name. A car, a magnifying glass and a speech bubble merge into one red circle: searching for the right car with someone on your side. The wordmark carries the belmoto line, so the new brand keeps its roots.', storyDe: 'Für ein Leasing-Vergleichsportal haben wir ein Symbol entwickelt, das auch ohne Namen erkennbar ist. Auto, Lupe und Sprechblase verschmelzen zu einem roten Kreis: das passende Auto finden, mit jemandem an der Seite. Der Schriftzug trägt die belmoto-Zeile weiter, so behält die neue Marke ihre Wurzeln.' },
            { name: 'Soul Power', slug: 'soul-power', sector: 'Online coaching & training', sectorDe: 'Online-Coaching & Training', story: 'We created a calm, premium identity for an online coaching business that works with coaches, therapists and women entrepreneurs. One flowing line draws a figure opening its arms inside a circle, light enough to feel sensitive and strong enough to carry a brand. Deep blue and gold give it the quiet confidence of a high-end offer.', storyDe: 'Für ein Online-Coaching-Business für Coaches, Therapeuten und Unternehmerinnen haben wir eine ruhige, hochwertige Identität geschaffen. Eine fließende Linie zeichnet eine Figur, die im Kreis die Arme öffnet, leicht genug für Feingefühl und stark genug für eine Marke. Tiefblau und Gold geben ihr die stille Sicherheit eines Premium-Angebots.' },
            { name: 'AI Hub', slug: 'ai-hub', sector: 'Artificial intelligence', sectorDe: 'Künstliche Intelligenz', country: 'Switzerland', story: 'A Swiss hub that shows artificial intelligence to business, politics and the public needed a sign that makes AI feel human. We let a network of connected nodes grow into the shape of a brain, so technology and thinking read as one idea. The mark runs through to the business cards in midnight navy and circuit blue.', storyDe: 'Ein Schweizer Hub, der künstliche Intelligenz für Wirtschaft, Politik und Öffentlichkeit zeigt, brauchte ein Zeichen, das KI menschlich wirken lässt. Wir lassen ein Netz verbundener Knoten zur Form eines Gehirns wachsen, so werden Technik und Denken zu einer Idee. Bis zu den Visitenkarten in Mitternachtsblau und Circuit-Blau.' },
            { name: 'Bootsfreund', slug: 'bootsfreund', sector: 'Boating school & skipper training', sectorDe: 'Bootsschule & Skippertraining', country: 'Germany', story: 'For a boating school and skipper training we drew a sail and a hull in a few quick strokes, full of wind and movement. The mark is simple enough to be stitched on caps and shirts and still reads clearly on the website. Harbour navy and lagoon blue bring in the sea, the sun stays in the story.', storyDe: 'Für eine Bootsschule mit Skippertraining haben wir Segel und Rumpf in wenigen schnellen Strichen gezeichnet, voller Wind und Bewegung. Das Zeichen ist einfach genug für den Stick auf Kappen und Shirts und bleibt auf der Website klar lesbar. Hafen-Navy und Lagunenblau bringen das Meer hinein.' },
            { name: 'Dr. Forstbach Cup', slug: 'dr-forstbach-cup', sector: 'eFootball tournament', sectorDe: 'eFootball-Turnier', country: 'Germany', story: 'We gave an eFootball tournament running since 1994 a badge worthy of its anniversary. A sprinting player bursts out of the club\'s trophy yellow, built to excite players on screen and look right next to sponsors\' logos. The system works as a full badge, as a stacked logo and as a symbol on its own.', storyDe: 'Einem eFootball-Turnier, das seit 1994 ausgetragen wird, haben wir ein Badge gegeben, das seines Jubiläums würdig ist. Ein sprintender Spieler bricht aus dem Pokalgelb hervor, mitreißend für Spieler am Bildschirm und stark neben Sponsorenlogos. Das System funktioniert als Badge, gestapeltes Logo und als Symbol allein.' },
            { name: 'Tante Emma', slug: 'tante-emma', sector: 'Grocery delivery', sectorDe: 'Lebensmittel-Lieferdienst', country: 'Germany', story: 'For a grocery delivery service we brought back the warmth of the German corner shop. The logo gives the brand a face: a friendly aunt with glasses, set in a handwritten script, so ordering online feels like popping in next door. Bottle green and fresh mint keep it light and trustworthy.', storyDe: 'Für einen Lebensmittel-Lieferdienst haben wir die Wärme des Tante-Emma-Ladens zurückgeholt. Das Logo gibt der Marke ein Gesicht: eine freundliche Tante mit Brille in Handschrift, damit sich die Online-Bestellung anfühlt wie ein Besuch nebenan. Flaschengrün und frische Minze halten es leicht und vertrauenswürdig.' },
            { name: 'Spacebrewery', slug: 'spacebrewery', sector: 'Space community meet-up', sectorDe: 'Raumfahrt-Stammtisch', country: 'Germany', story: 'For a Munich community of space enthusiasts who meet over a beer, we joined their two worlds in one badge. An astronaut rises out of a hop cone like a rocket on lift-off, framed in a classic brewery crest. It feels at home on a beer mat and in a space-industry network alike.', storyDe: 'Für eine Münchner Community von Raumfahrtbegeisterten, die sich bei einem Bier trifft, haben wir beide Welten in einem Wappen vereint. Ein Astronaut steigt wie eine Rakete aus einem Hopfenzapfen auf, gefasst in ein klassisches Brauerei-Wappen. Es passt auf den Bierdeckel ebenso wie in ein Raumfahrt-Netzwerk.' }
          ]
        }),
        portfolioProject({
          title: 'Mascots & Characters', company: 'Mascots & Characters', slug: 'mascots',
          sector: 'Mascot design · Character brands',
          summary: 'Characters that carry a brand: mascots for teams, shops, food and gaming, drawn by us from the first sketch to the finished logo. A good mascot gives a brand a face people remember, and it keeps working on shirts, stickers, packaging and social media.',
          cover: 'images/logos/mascots-cover.webp',
          logos: [
            { name: 'Mission Clever Kids', slug: 'fire-fox', sector: 'Fire safety for children', sectorDe: 'Brandschutz für Kinder', country: 'Germany', slides: 4, story: 'We created the companion for Mission Clever Kids, a hands-on fire safety programme for children from 5 to 12. The fox firefighter is brave, curious and a little cheeky, so younger and older kids both want to follow him. He comes as a series of poses, from the proud hero to the hose in action, ready for events, certificates and learning materials.', storyDe: 'Für Mission Clever Kids, ein praktisches Brandschutzprogramm für Kinder von 5 bis 12, haben wir einen Begleiter geschaffen. Der Feuerwehr-Fuchs ist mutig, neugierig und ein bisschen frech, damit Kleine und Große ihm gern folgen. Er kommt als Serie von Posen, vom stolzen Helden bis zum Schlauch im Einsatz, bereit für Events, Urkunden und Lernmaterial.' },
            { name: 'OCR Gorillas Austria', slug: 'ocr-gorillas-austria', sector: 'Obstacle course racing team', sectorDe: 'Hindernislauf-Team', country: 'Austria', story: 'For an Austrian obstacle racing team we drew a gorilla that punches straight through its own badge. Bold lime type and a strong black outline make it readable from a distance, in the mud and at the finish line. The gorilla and the wordmark also work apart, on shirts, stickers and social media.', storyDe: 'Für ein österreichisches Hindernislauf-Team haben wir einen Gorilla gezeichnet, der direkt durch sein eigenes Abzeichen schlägt. Kräftige Lime-Schrift und eine starke schwarze Kontur machen ihn auch aus der Distanz lesbar, im Schlamm und im Ziel. Gorilla und Schriftzug funktionieren auch einzeln, auf Shirts, Stickern und in Social Media.' },
            { name: 'Faire Teile', slug: 'faire-teile', sector: 'Blog for car repair workshops', sectorDe: 'Blog für Kfz-Werkstätten', country: 'Germany · Austria', story: 'For a blog that stands up for independent car workshops in the spare parts market, we created a hero they can rally behind. Thumbs up and phone in hand, he stands for fair prices and clear information. The bold green and yellow wordmark sits on a gear, so the brand speaks the language of the workshop.', storyDe: 'Für einen Blog, der sich im Ersatzteilmarkt für freie Werkstätten stark macht, haben wir einen Helden geschaffen, hinter dem sie stehen können. Daumen hoch, Handy in der Hand, steht er für faire Preise und klare Informationen. Der kräftige grün-gelbe Schriftzug sitzt auf einem Zahnrad und spricht die Sprache der Werkstatt.' },
            { name: 'Brothers of Firemonkeys', slug: 'brothers-of-firemonkeys', sector: 'Motorcycle club', sectorDe: 'Motorradclub', story: 'We designed the back patch for a small motorcycle club\'s jackets. A fierce ape head rises out of the flames above a bold banner, readable from across the road and strong enough to become the club\'s sign. Front, side and head-only versions cover jackets, shirts and stickers.', storyDe: 'Für die Jacken eines kleinen Motorradclubs haben wir das Rückenlogo gestaltet. Ein grimmiger Affenkopf steigt aus den Flammen über einem kräftigen Banner, lesbar über die Straße hinweg und stark genug, um zum Zeichen des Clubs zu werden. Front-, Seiten- und Kopfversionen decken Jacken, Shirts und Sticker ab.' },
            { name: 'Crypto Chicken', slug: 'crypto-chicken', sector: 'Fries & chicken snack bar', sectorDe: 'Imbiss für Pommes & Hähnchen', country: 'Germany', story: 'A snack bar that gives its guests cryptocurrency needed a logo with the same sense of humour. Our answer is a startled chicken with bitcoins for eyes, impossible to forget. It comes in four colour versions, so the menu, cups and social media never look the same twice.', storyDe: 'Ein Imbiss, der seinen Gästen Kryptowährung schenkt, brauchte ein Logo mit genauso viel Humor. Unsere Antwort ist ein verdutztes Huhn mit Bitcoins als Augen, das man nicht vergisst. Es kommt in vier Farbversionen, damit Karte, Becher und Social Media nie zweimal gleich aussehen.' },
            { name: 'Solid Bam', slug: 'solid-bam', sector: 'Karting cleaning product', sectorDe: 'Reinigungsmittel für Kartsport', story: 'For a cleaning product made for karting we turned \'tough on dirt, gentle on the kart\' into a character. A rubber duck in a racing helmet takes the corner on the track, strong and playful at once. The badge carries the slogan \'only for racing purpose\' right where racers will see it.', storyDe: 'Für ein Reinigungsmittel aus dem Kartsport haben wir „hart zum Schmutz, sanft zum Kart“ in eine Figur übersetzt. Eine Badeente im Rennhelm nimmt die Kurve, kraftvoll und verspielt zugleich. Das Badge trägt den Slogan „only for racing purpose“ genau dort, wo Rennfahrer ihn sehen.' }
          ]
        })
      ]
    },

    packaging: {
      index: '02 / 06',
      title: 'Packaging',
        companies: ['MTEXX', 'TruNuzzle', 'Burning Bernd', 'Nordsjål', 'Putzheld', 'Hanfbar', 'Nourish & Purr', 'Soma Functionals', 'Energized Health', 'Green Valley Herbal Tea', 'The West Winds Distillers', 'Everton Hills Estate'],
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
            cover: 'images/packaging/trunuzzle-cover.webp?v=51',
            image1: 'images/packaging/trunuzzle-01.webp?v=51',
            image2: 'images/packaging/trunuzzle-02.webp?v=51',
            image3: 'images/packaging/trunuzzle-03.webp?v=51',
            more: ['images/packaging/trunuzzle-04.webp?v=51', 'images/packaging/trunuzzle-05.webp?v=51', 'images/packaging/trunuzzle-06.webp?v=51']
        }),
        portfolioProject({
            title: 'Burning Bernd Ketchup', company: 'Burning Bernd', slug: 'burning-bernd-ketchup', name: 'Burning Bernd', country: 'Germany',
            sector: 'Food & Sauces · Gift Box Packaging',
            summary: 'A gift box for Burning Bernd, the first “burning” ketchup: a whisky-flavoured BBQ ketchup with a flambé sauce that is poured over the meat and set alight. The front splits into black and red, with a glossy ketchup splash on one side and rising flames on the other, framed in gold around a window that shows the bottle inside. The sides tell the founder’s story of a world trip through 34 countries and carry a full Short Ribs recipe, so the box works as a gift that explains the product on its own. Prepared as a single print-ready dieline with the window cut-out.',
            cover: 'images/packaging/burning-bernd-cover.webp',
            image1: 'images/packaging/burning-bernd-01.webp',
            image2: 'images/packaging/burning-bernd-02.webp',
            image3: 'images/packaging/burning-bernd-03.webp'
        }),
        portfolioProject({
            title: 'Norwegischer Wald', company: 'Goodaro GmbH', slug: 'nordsjal-norwegischer-wald', name: 'Nordsjål', country: 'Germany',
            sector: 'Sauna & Wellness · Label Design',
            summary: 'A wrap-around bottle label for Norwegischer Wald, an organic sauna infusion concentrate by Nordsjål, “the Nordic soul”, made with dwarf pine, pine needle and mint oils and water from the Norwegian fjords. The front is built like a clearing in the woods: a rough orange brush block carries the brand mark, a misty pine-forest photograph opens a window through the dark label, and the name runs upward in fresh green beside it. One side tells the story and explains the infusion in three lines, the other holds the full legal panel with hazard pictograms, UFI code and barcode, so a small 100 ml bottle stays calm, natural and fully compliant. Delivered as a print-ready label with 2 mm bleed.',
            cover: 'images/packaging/norwegischer-wald-cover.webp',
            image1: 'images/packaging/norwegischer-wald-01.webp',
            image2: 'images/packaging/norwegischer-wald-02.webp',
            image3: 'images/packaging/norwegischer-wald-03.webp',
            more: ['images/packaging/norwegischer-wald-04.webp', 'images/packaging/norwegischer-wald-05.webp']
        }),
        portfolioProject({
            title: 'Putzheld Küchenreiniger', company: 'Putzheld', slug: 'putzheld-kuechenreiniger', name: 'Putzheld', country: 'Germany',
            sector: 'Household Cleaning · Label Design',
            summary: 'A die-cut wrap label for the Putzheld kitchen cleaner, “Sauber kann jeder” – anyone can clean. The shape is the idea: a large rounded edge follows the curved shoulder of the spray bottle, so the label sits on the pack like it belongs there. The front shouts on the supermarket shelf with fresh lime green, sparkling soap bubbles, a red “Antibakteriell” banner and a bold, outlined “Küchen Reiniger”. The narrow side repeats the name vertically with the safety pictograms, and the back holds the manufacturer details, usage text, barcode, QR code and quality seals, all inside one clean rounded frame.',
            cover: 'images/packaging/putzheld-cover.webp',
            image1: 'images/packaging/putzheld-01.webp',
            image2: 'images/packaging/putzheld-02.webp',
            image3: 'images/packaging/putzheld-03.webp',
            more: ['images/packaging/putzheld-04.webp']
        }),
        portfolioProject({
            title: 'Frieda & Anna', company: 'Hanfbar', slug: 'hanfbar-frieda-anna', name: 'Hanfbar', country: 'Austria',
            sector: 'CBD Hemp · Label Design',
            summary: 'Jar labels for Hanfbar’s Austrian CBD hemp flowers, Frieda and Anna, in a tall 5 g and a low 2 g glass jar. The label works as its own tamper seal: a narrow “HEMP” strip runs from the front panel up over the screw lid and ends in a round “High Quality” badge on top, so the jar can only be opened by breaking it. The front pairs a calm hemp green with the strain name in bold capitals, the side carries the weight and web address, and the back holds THC and CBD values, origin and the legally required health warning, framed in black on both sides. A second round Hanfbar sticker completes the set, and the system runs in several colourways for further strains.',
            cover: 'images/packaging/hanfbar-cover.webp',
            image1: 'images/packaging/hanfbar-01.webp?v=54',
            image2: 'images/packaging/hanfbar-02.webp',
            image3: 'images/packaging/hanfbar-03.webp'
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
      index: '03 / 06',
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
      index: '04 / 06',
      title: 'Editorial & Print',
        companies: ['Katja Holzhey', 'Schubert System Elektronik', 'SIFK', 'SOVADIS', 'Ruckstuhl Gruppe', 'Infinity Diving Safari', 'CannadryGIN', 'Marienfelder Grill Haus', 'Heinze', 'Fonte Drinks', 'Kunstrasen König', 'The Road Assistor', 'Disruptive Production', 'Maverick Property Group'],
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
            title: 'SIFK — Africa is Growing', company: 'SIFK GmbH', slug: 'sifk-africa-brochure', name: 'SIFK', country: 'Germany',
            sector: 'International Business Consulting · Brochure Design',
            summary: 'An eight-page A4 brochure for SIFK, a German consultancy that helps small and mid-sized companies enter African markets through its own offices in nine African countries. Under the headline “Africa is growing”, SIFK blue, warm cream and a terracotta accent lead the reader from opportunity to action: trade figures turned into a clear timeline and 2024 overview, a map of the offices, the industries Germany supplies, the government-funded Africa Consulting Vouchers and the full range of services. Dotted maps, soft glass panels and real city photography keep the facts easy to read and the tone confident, ending with one clear invitation to get in touch.',
            cover: 'images/print/sifk-cover.webp',
            image1: 'images/print/sifk-01.webp',
            image2: 'images/print/sifk-02.webp',
            image3: 'images/print/sifk-03.webp',
            more: ['images/print/sifk-04.webp']
        }),
          portfolioProject({
            title: 'SOVADIS', company: 'SOVADIS GmbH', slug: 'sovadis-brochure', name: 'SOVADIS', country: 'Switzerland',
            sector: 'Business Sale Advisory · Brochure Design',
            summary: 'A four-panel folded A5 brochure for SOVADIS, a Swiss advisory firm that prepares owner-led companies for sale so they reach the price they deserve. Under the promise “Mehr Wert. Weniger Risiko.”, deep blue, warm gold and clean white carry the reader from the problem to the plan: why preparation decides the price, the four-step approach from first assessment to the sale itself, the levers that raise a company’s value with real examples, the right moment to start and the owner behind the service. A modular grid of photos and colour blocks, short scannable lists and clear icons keep a serious subject calm and easy to follow.',
            cover: 'images/print/sovadis-cover.webp',
            image1: 'images/print/sovadis-01.webp',
            image2: 'images/print/sovadis-02.webp',
            image3: 'images/print/sovadis-03.webp'
        }),
          portfolioProject({
            title: 'RADIX für KMU', company: 'Ruckstuhl Gruppe AG', slug: 'radix-fuer-kmu', name: 'RADIX', country: 'Switzerland',
            sector: 'Business Outsourcing · Brochure Design',
            summary: 'A four-page A4 brochure for RADIX für KMU, the back-office service of the Swiss Ruckstuhl Gruppe that takes finance, HR, administration, IT and marketing off the hands of small and mid-sized companies. Under the promise “Mehr Zeit für Ihr Kerngeschäft”, a clear blue-and-graphite palette leads from the cover to a single, open inside spread: why outsourcing in Switzerland pays off, a word cloud that shows the whole range at a glance, and a service overview that sets the starter package against optional add-ons. The back introduces the team in person, so the offer ends with real faces and a direct way to get in touch.',
            cover: 'images/print/radix-cover.webp',
            image1: 'images/print/radix-01.webp',
            image2: 'images/print/radix-02.webp',
            image3: 'images/print/radix-03.webp'
        }),
          portfolioProject({
            title: 'Sataya Flyer', company: 'Infinity Diving Safari', slug: 'infinity-diving-flyer', name: 'Infinity Diving Safari', country: 'Egypt',
            sector: 'Diving & Boat Trips · Flyer Design',
            summary: 'A flyer for Infinity Diving Safari, a diving company on the Red Sea in Egypt that takes guests by boat to Sataya, the reef where wild dolphins live. The cover opens on the dolphins and a bold “Sataya”, so the reason to book is clear at first sight. Inside, the four ways to travel, from a day boat to a full week on board, sit on one simple timeline, framed by the two boats with their key facts. The back brings together contacts, social channels and a QR code, so the next step is always one glance away.',
            cover: 'images/print/infinity-diving-flyer-cover.webp',
            image1: 'images/print/infinity-diving-flyer-01.webp',
            image2: 'images/print/infinity-diving-flyer-02.webp',
            image3: 'images/print/infinity-diving-flyer-03.webp'
        }),
          portfolioProject({
            title: 'CannaGIN', company: 'CannadryGIN', slug: 'cannagin-flyer', name: 'CannaGIN', country: 'Germany',
            sector: 'Spirits · Flyer Design',
            summary: 'A gate-fold flyer for CannaGIN, an award-winning CBD-infused dry gin made in Germany that relaxes without getting you high. The big gold “CannaGIN” is split across the two front flaps, so opening the flyer literally opens the name. Inside, matte black and soft gold carry the reader through three short chapters: the motivation behind the gin, the botanicals from Austrian CBD and Croatian juniper to lavender and vanilla, and the distilling process. Dark product photography, the medals and a clear “100% legal, no THC” message keep a sensitive product premium, calm and easy to trust.',
            cover: 'images/print/cannagin-cover.webp?v=49',
            image1: 'images/print/cannagin-01.webp?v=49',
            image2: 'images/print/cannagin-02.webp?v=49',
            image3: 'images/print/cannagin-03.webp?v=49'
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
      index: '05 / 06',
      title: 'Events & Large Format',
      companies: ['Al Ain Equestrian Festival', 'Infinity Diving Safari', 'EasyFirma', 'Schubert System Elektronik', 'Teig & Füllung', 'Endless Summer Cruisin’'],
      lead: 'We create a clear and coordinated visual presence across events, exhibitions and the physical spaces around them.',
      capabilities: ['Event visual systems', 'Exhibition & spatial graphics', 'Signage & LED screens', 'Invitations & large-format production'],
        cover: { src: 'images/category-covers/events.webp', alt: 'Events & Large Format category cover', position: 'center', fit: 'cover' },
      rows: [1, 2, 2],
      images: [
        portfolioProject({
          title: 'Red Sea Roll-Up Banners', company: 'Infinity Diving Safari', slug: 'infinity-diving-rollups', name: 'Infinity Diving Safari', also: ['print'], country: 'Egypt',
          sector: 'Diving & Boat Trips · Roll-Up Banners',
          summary: 'A set of three roll-up banners for Infinity Diving Safari, a diving company on the Red Sea in Egypt that takes guests by boat to Sataya, the reef where wild dolphins live. Made to stand side by side at travel and dive fairs, each banner has one job: the first sells the destination with the dolphins and a bold golden “SATAYA”, the second presents the boats and the ways to travel, and the third shows real guests and a hand-drawn map of the reefs. Deep navy, warm gold and the same brush-stroke frames turn the three into one wall, while each banner still works on its own.',
          cover: 'images/events/infinity-diving-rollups-cover.webp',
            image1: 'images/events/infinity-diving-rollups-01.webp',
            image2: 'images/events/infinity-diving-rollups-02.webp',
            image3: 'images/events/infinity-diving-rollups-03.webp',
            more: ['images/events/infinity-diving-rollups-04.webp', 'images/events/infinity-diving-rollups-05.webp', 'images/events/infinity-diving-rollups-06.webp']
        }),
        portfolioProject({
          title: 'Al Ain Equestrian Festival', company: 'Al Ain Equestrian Festival', slug: 'al-ain-equestrian-festival', name: 'Al Ain Equestrian Festival', also: ['branding', 'campaigns'], country: 'United Arab Emirates', featured: 7,
          sector: 'Equestrian Sport · International Events · Event Branding',
          summary: 'A complete event identity for the Al Ain Equestrian Festival at Al Mubazzarah Park, held at the foot of Jebel Hafeet. A gold horse-and-fortress emblem, deep festival purple and a crenellated border pattern inspired by Al Ain’s historic forts carry the festival across every touchpoint: entrance flags, wayfinding signage, accreditation, staff apparel and merchandise, and a weekly social media campaign.',
          cover: 'images/events/al-ain-festival-cover.webp',
            image1: 'images/events/al-ain-festival-01.webp',
            image2: 'images/events/al-ain-festival-02.webp',
            image3: 'images/events/al-ain-festival-03.webp',
            more: ['images/events/al-ain-festival-04.webp', 'images/events/al-ain-festival-05.webp', 'images/events/al-ain-festival-06.webp', 'images/events/al-ain-festival-07.webp']
        }),
        portfolioProject({
          title: 'Teig & Füllung', company: 'Teig & Füllung', slug: 'teig-und-fuellung', name: 'Teig & Füllung', also: ['print'], country: 'Germany',
          sector: 'Regional Food · Vending Machine Wrap',
          summary: 'A full wrap for the 24/7 vending machine of Teig & Füllung, a maker of Swabian delicacies. Working with the client’s hand-drawn logo, we built the look on bright yellow, black brush strokes and hand-lettered type, so the machine stands out from across the street. Both sides carry “Schwäbische Feinkost” and the line “Hier kommt Heimat raus” in large letters, the front frames the product window, an arrow points to the dispensing flap, and a 24/7 badge and the contact details appear on every face. The wrap was prepared as separate print files for each side, the front, the payment module and the flap.',
          cover: 'images/events/teig-fuellung-cover.webp',
            image1: 'images/events/teig-fuellung-01.webp',
            image2: 'images/events/teig-fuellung-02.webp',
            image3: 'images/events/teig-fuellung-03.webp'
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
    },
    campaigns: {
      index: '06 / 06',
      title: 'Campaigns & Content',
        companies: ['geopatra.ai', "Al Shira'aa", 'Al Ain Equestrian Festival'],
      lead: 'We turn important messages into focused visual ideas that earn attention and stay coherent across every channel.',
      capabilities: ['Creative direction', 'Key visuals & campaign systems', 'Social media & paid advertising', 'Outdoor graphics & vehicle wraps'],
      cover: { src: 'images/category-covers/campaigns.webp', alt: 'Campaigns & Content category cover', position: 'center', fit: 'cover' },
      rows: [1, 2, 2],
      images: [
        portfolioProject({ title: 'Geopatra Launch Campaign', company: 'geopatra.ai', slug: 'geopatra', name: 'Geopatra', country: 'Germany', also: ['web'], featured: 4, sector: 'AI Software · Marketing Technology', summary: 'A LinkedIn launch campaign for geopatra.ai, a tool that shows how visible a brand is in AI-generated search answers. Each post turns one product feature, from the GEO audit to the AI visibility score, into a clear, data-led visual with bold headlines on a dark violet background and a direct invitation to try the beta.', cover: 'images/web/cover-geopatra.webp', image1: 'images/web/geopatra-01.webp', image2: 'images/web/geopatra-02.webp', image3: 'images/web/geopatra-03.webp' })
      ]
    }
  },

  testimonials: [
    { projects: ['al-shiraa', 'al-ain-equestrian-festival'], name: 'Samantha Kettle', role: '', company: "Al Shira'aa",
      quote: 'It is always seamless working with Petar and 2percent. Great ideas, fast working and fantastic at graphics and design! I would recommend Petar to anyone who is developing a brand, needs guidance and help for all social media aspects!' },
    { project: 'trunuzzle-dog-calming-chews', name: 'Founder of TruNuzzle™', role: '', company: false,
      quote: '2percent is an incredibly talented studio that captured the exact heart and warmth I wanted for TruNuzzle. From the logo and custom dog illustrations to the final packaging, every detail was handled with care, creativity, and the most wonderful stories behind it. I am thrilled with how our brand looks and wholeheartedly recommend working with them!' },
    { project: 'mtexx-advent-calendar', name: 'MTEXX', role: '', original: 'de',
      quoteDe: 'Schnelle Korrekturen, schnelle Umsetzung und gute Ideen mit zusätzlichem Input. Alles ist einfach verständlich, und die Daten kommen sauber strukturiert.',
      quote: 'Quick corrections, fast turnaround and good ideas with extra input. Everything is easy to understand, and the files arrive cleanly structured.' },
    { logo: 'spacebrewery', name: 'Spacebrewery', role: '', original: 'de',
      quoteDe: 'Sehr entgegenkommend und freundlich. Immer bereit, Änderungen schnell umzusetzen, und gibt sich jederzeit viel Mühe. Eine sehr angenehme Zusammenarbeit mit einem tollen, kreativen Ergebnis!',
      quote: 'Very accommodating and friendly. Always ready to make changes quickly and always puts in real effort. A very pleasant collaboration with a great, creative result!' },
    { logo: 'brothers-of-firemonkeys', name: 'Andree', role: '', company: 'Brothers of Firemonkeys', original: 'de',
      quoteDe: 'Ich bin sehr zufrieden und kann ihn nur empfehlen, ein top Mann! Die Zusammenarbeit war unkompliziert und einfach.',
      quote: 'I am very happy and can only recommend him, a top guy! Working together was straightforward and easy.' },
    { project: 'brotlabor', name: 'Alex', role: '', original: 'de',
      quoteDe: 'Die Zusammenarbeit mit 2percent war von Anfang bis Ende eine durchweg positive Erfahrung. Aus meinen Ideen entstand Schritt für Schritt ein durchdachtes Webdesign mit einer klaren visuellen Identität, viel Liebe zum Detail und einer ausgezeichneten Benutzerführung. Er hat Änderungen nicht einfach nur umgesetzt, sondern häufig durch eigene, durchdachte Lösungen sinnvoll verbessert. Für zukünftige Projekte ist er definitiv meine erste Anlaufstelle.',
      quote: 'Working with 2percent was a thoroughly positive experience from start to finish. Step by step, my ideas became a well-thought-out web design with a clear visual identity, great attention to detail and excellent user guidance. Changes were not simply carried out but often improved with his own well-considered solutions. For future projects, he is definitely my first port of call.' },
    { project: 'kunstrasen-konig', name: 'Erika Weber', role: '', original: 'de',
      quoteDe: 'Die Zusammenarbeit mit 2percent kann ich nur empfehlen. Sehr sympathische Kommunikation, Änderungswünsche wurden treffsicher und in kürzester Zeit umgesetzt. Schnell. Sauber. Einwandfrei.',
      quote: 'I can only recommend working with 2percent. Very friendly communication, and change requests were carried out accurately and in no time. Fast. Clean. Flawless.' },
    { logo: 'fire-fox', name: 'Kerstin Ludwig-Schmidpeter', role: '', company: 'Mission Clever Kids', original: 'de',
      quoteDe: 'Vielen lieben Dank für die tolle Arbeit! Ich freue mich wirklich sehr über das Ergebnis. Unser Fuchs passt wunderbar zu Mission Clever Kids. Nochmals vielen Dank für die wirklich angenehme Zusammenarbeit und Ihre kreativen Ideen.',
      quote: 'Thank you so much for the great work! I am really delighted with the result. Our fox fits Mission Clever Kids perfectly. Thank you again for a truly pleasant collaboration and your creative ideas.' },
    { project: 'architects-darling-2026', name: 'Heinze', role: '', original: 'de',
      quoteDe: 'Die Entwürfe sind super, die Kommunikation unkompliziert und schnell. Die Daten haben eine hohe Qualität. Ein Profi! Gern wieder!',
      quote: 'The designs are great, and communication was easy and fast. The files are of high quality. A pro! Happy to work together again!' },
    { logo: 'getyourdrive', name: 'GetYourDrive', role: '', original: 'de',
      quoteDe: 'Briefing sehr gut aufgenommen, weiterführende Fragen zum Geschäftszweck gestellt und daraufhin ein passendes Logo mit tieferem Sinn und gutem Design erstellt. Sehr schnelle Arbeit!',
      quote: 'He took the briefing on board very well, asked follow-up questions about our business and then created a fitting logo with deeper meaning and good design. Very fast work!' },
    { project: 'schubert-power-monitoring', name: 'Susanne', role: 'Marketing', original: 'de',
      quoteDe: 'Vielen Dank für das klasse Design! Und vielen Dank, dass Sie die Unterlagen so vollständig und sauber aufbereitet haben.',
      quote: 'Thank you for the great design! And thank you for preparing all the files so completely and cleanly.' },
    { logo: 'ai-hub', name: 'AI Hub', role: '', original: 'de',
      quoteDe: 'Vielen Dank, tolle Arbeit, sehr zuvorkommend und schnell in der Reaktion. Gerne wieder!',
      quote: 'Thank you very much, great work, very obliging and quick to respond. Happy to work together again!' }
  ]
};
