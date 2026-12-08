import { products, variantsFor } from './catalog.js';
import { policies } from './policies.js';

export const SITE_URL = 'https://snackchaska.shop';
export const BRAND_NAME = 'CHASKA Snacks';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/chaska-tabletop-lifestyle.jpg`;
export const BRAND_LOGO = `${SITE_URL}/chaska-logo.svg`;

export const CANONICAL_ROUTES = [
  '/',
  '/collections',
  '/products/cheddar-cheese',
  '/products/jalapeno-makhana',
  '/products/chocolate',
  '/products/mint-pudhina',
  '/products/all-four-flavours-combo',
  '/about',
  '/b2b',
  '/faq',
  '/contact',
  '/policies/shipping',
  '/policies/returns',
  '/policies/privacy',
  '/policies/terms',
];

export const ALL_FAQS = [
  { cat: 'PRODUCTS & INGREDIENTS', q: 'What is makhana and why is it better than fried chips?', a: 'Makhana (also known as fox nuts or lotus seeds) is an ancient, nutrient-rich super-seed harvested from Bihar\u2019s freshwater wetlands. Unlike potato or corn snacks, CHASKA makhana is slow air-roasted\u2014never deep-fried. It is naturally light, airy, and delivers serious crunch without heavy saturated fats or palm oil.' },
  { cat: 'PRODUCTS & INGREDIENTS', q: 'Are all 4 flavours in stock and available right now?', a: 'Yes! All 4 flavours\u2014Cheddar Cheese, Jalape\u00f1o, Chocolate, and Mint Pudhina\u2014come in 50g pouches, 70g jars and 100g jars. Choose a pack on its product page to check current availability.' },
  { cat: 'PRODUCTS & INGREDIENTS', q: 'Which flavours are vegan or gluten-free?', a: 'Jalape\u00f1o, Chocolate, and Mint Pudhina are 100% vegan with zero dairy ingredients. Cheddar Cheese contains authentic milk solids for that unmistakable sharp cheese profile. Makhana itself is naturally gluten-free.' },
  { cat: 'PRODUCTS & INGREDIENTS', q: 'What kind of oil do you use for roasting?', a: 'We use a light touch of refined sunflower oil solely so our gourmet spices adhere evenly to the puffed seed. We never use palm oil, hydrogenated fats, or deep-fry tubs.' },
  { cat: 'ORDERS & SHIPPING', q: 'How long does shipping take across India?', a: 'We dispatch all orders within 24 hours of placement. Metro cities (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai) typically arrive in 2\u20133 business days. Tier-2 and Tier-3 cities take 3\u20135 business days.' },
  { cat: 'ORDERS & SHIPPING', q: 'Do you offer free shipping?', a: 'Yes! All orders over \u20b9499 qualify for Free Express Shipping anywhere in India. For orders below \u20b9499, a nominal flat courier fee of \u20b949 is added at checkout.' },
  { cat: 'ORDERS & SHIPPING', q: 'Can I track my order live?', a: 'Yes. The moment your parcel is scanned by our courier partners (Bluedart, Delhivery, Xpressbees), you receive an automated SMS and WhatsApp message with your live tracking URL.' },
  { cat: 'QUALITY & STORAGE', q: 'What is the shelf life of CHASKA packs?', a: 'Every pack has an airtight moisture-barrier seal ensuring a 6-month shelf life from the date of manufacture. You will find the exact best-before date on the back of each pouch.' },
  { cat: 'QUALITY & STORAGE', q: 'How should I store opened packs to preserve crunch?', a: 'While most customers finish a pack in one sitting, if you have leftovers, simply fold the top tightly with a clip or transfer to an airtight container. Keep in a cool, dry place away from direct sunlight.' },
  { cat: 'QUALITY & STORAGE', q: 'What is your freshness & satisfaction guarantee?', a: 'If your pack arrives damaged, unsealed, or compromised in transit, let us know within 48 hours at snackchaska@gmail.com with a picture. We will send a free replacement box or issue a 100% refund immediately.' },
  { cat: 'B2B & BULK', q: 'Do you offer corporate gifting and custom branding?', a: 'Yes! We create custom corporate hampers, employee onboarding gift boxes, and event pouches starting from 50 units with custom sleeves and GST invoices. Visit our B2B page for instant quote requests.' },
];

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  legalName: 'CHASKA Snacks',
  alternateName: ['CHASKA', 'Chaska', 'Snack Chaska', 'Chaska Snacks', 'Chaska Makhana', 'snackchaska.shop'],
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: BRAND_LOGO,
  },
  image: DEFAULT_OG_IMAGE,
  description: 'Modern Indian snacking brand crafting slow-roasted, air-popped Grade-A Mithila makhana in bold flavours including Cheddar Cheese, Jalapeño, Chocolate, and Mint Pudhina.',
  email: 'snackchaska@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Noida & New Delhi',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'snackchaska@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BRAND_NAME,
  alternateName: ['CHASKA', 'Chaska', 'Snack Chaska', 'Chaska Snacks'],
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/collections?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function makeProductListSchema() {
  return {
    '@type': 'ItemList',
    name: 'CHASKA Snacks Roasted Makhana Flavours',
    numberOfItems: products.length,
    itemListElement: products.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${SITE_URL}/products/${p.handle}`,
      name: `CHASKA ${p.title} Roasted Makhana`,
      image: `${SITE_URL}${p.image}`,
    })),
  };
}

function makeProductSchema(prod) {
  const variants = variantsFor(prod);
  const prices = variants.map(v => Number(v.price));
  const lowPrice = Math.min(...prices).toFixed(2);
  const highPrice = Math.max(...prices).toFixed(2);
  const reviews = prod.reviews || [];
  const ratingSum = reviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
  const ratingValue = reviews.length ? Number((ratingSum / reviews.length).toFixed(2)) : 4.8;

  const productUrl = `${SITE_URL}/products/${prod.handle}`;
  const offerItems = variants.map(v => ({
    '@type': 'Offer',
    name: v.title || v.label,
    sku: v.id,
    priceCurrency: 'INR',
    price: Number(v.price).toFixed(2),
    availability: v.availableForSale === false
      ? 'https://schema.org/OutOfStock'
      : 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    url: v.variantId ? `${productUrl}?pack=${encodeURIComponent(v.id)}` : productUrl,
    seller: { '@id': `${SITE_URL}/#organization` },
  }));

  return {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: `CHASKA ${prod.title} Roasted Makhana`,
    description: prod.description,
    image: (prod.images || [prod.image]).map(img => `${SITE_URL}${img}`),
    sku: prod.handle,
    category: 'Snacks > Roasted Makhana (Fox Nuts)',
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
      alternateName: ['CHASKA', 'Snack Chaska', 'Chaska Snacks'],
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice,
      highPrice,
      offerCount: offerItems.length,
      availability: 'https://schema.org/InStock',
      offers: offerItems,
    },
    ...(reviews.length ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue,
        reviewCount: reviews.length,
        bestRating: 5,
        worstRating: 1,
      },
      review: reviews.map(r => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: r.name },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.rating,
          bestRating: 5,
          worstRating: 1,
        },
        reviewBody: r.text,
      })),
    } : {}),
  };
}

export function normalizeSeoPath(pathname = '/') {
  let clean = String(pathname || '/').split('?')[0].split('#')[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  if (['/shop', '/gift-hampers', '/diy-kits', '/build-box', '/build-your-box'].includes(clean) || clean.startsWith('/collections/')) {
    return '/collections';
  }
  if (clean === '/our-story') {
    return '/about';
  }
  if (clean.startsWith('/product/')) {
    return `/products/${clean.slice('/product/'.length)}`;
  }
  const bareSlug = clean.slice(1);
  if (policies[bareSlug]) {
    return `/policies/${bareSlug}`;
  }
  return clean;
}

function buildNoscript({ heading, summary, links = [], paragraphs = [], faqItems = [] }) {
  const safeLinks = links
    .map(l => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`)
    .join('');
  const safeParagraphs = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
  const safeFaqs = faqItems
    .map(([q, a]) => `<dt>${escapeHtml(q)}</dt><dd>${escapeHtml(a)}</dd>`)
    .join('');

  return `<main>
  <h1>${escapeHtml(heading)}</h1>
  <p>${escapeHtml(summary)}</p>
  ${safeParagraphs}
  ${safeFaqs ? `<dl>${safeFaqs}</dl>` : ''}
  ${safeLinks ? `<nav aria-label="CHASKA links"><ul>${safeLinks}</ul></nav>` : ''}
</main>`;
}

const DEFAULT_NAV_LINKS = [
  { href: '/', label: 'CHASKA Snacks Home' },
  { href: '/collections', label: 'Shop Roasted Makhana Collections' },
  { href: '/products/cheddar-cheese', label: 'Cheddar Cheese Makhana' },
  { href: '/products/jalapeno-makhana', label: 'Jalapeño Makhana' },
  { href: '/products/chocolate', label: 'Chocolate Makhana' },
  { href: '/products/mint-pudhina', label: 'Mint Pudhina Makhana' },
  { href: '/products/all-four-flavours-combo', label: 'All 4 Flavours Variety Box' },
  { href: '/about', label: 'Our Story' },
  { href: '/b2b', label: 'Corporate Gifting & B2B' },
  { href: '/faq', label: 'FAQs' },
  { href: '/contact', label: 'Contact Us' },
];

export function getRouteSeo(pathname = '/') {
  const path = normalizeSeoPath(pathname);
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const baseRobots = 'index, follow, max-image-preview:large, max-snippet:-1';

  if (path === '/') {
    const title = 'CHASKA | Roasted Makhana & Indian Snacks';
    const description = 'Official store of CHASKA. Shop slow-roasted gourmet makhana in Cheddar Cheese, Jalapeño, Chocolate & Mint Pudhina. Free shipping over ₹499.';
    return {
      path,
      title,
      description,
      keywords: 'Chaska, Snack Chaska, Chaska Snacks, CHASKA makhana, roasted makhana, gourmet makhana, fox nuts India, healthy Indian snacks',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: 'CHASKA slow-roasted gourmet makhana packs and bowl',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, makeProductListSchema()],
      },
      noscriptHtml: buildNoscript({
        heading: 'CHASKA — Roasted Makhana & Indian Snacks',
        summary: description,
        paragraphs: [
          'A little masala, a lot of Chaska. Slow-roasted 6-suta Grade-A Mithila lotus seeds seasoned with Cheddar Cheese, Jalapeño, Dark Chocolate, and Mint Pudhina.',
        ],
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path === '/collections') {
    const title = 'Shop All Flavours | CHASKA — Roasted Makhana';
    const description = 'Explore all CHASKA slow-roasted gourmet makhana flavours and variety boxes: Cheddar Cheese, Jalapeño, Dark Chocolate, and Mint Pudhina.';
    return {
      path,
      title,
      description,
      keywords: 'Chaska snacks collection, Snack Chaska flavours, buy roasted makhana online, makhana variety box',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: `${SITE_URL}/images/chaska-all-four-combo-box.jpg`,
      ogImageAlt: 'CHASKA all four roasted makhana flavours collection',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            mainEntity: makeProductListSchema(),
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Collections', path: '/collections' },
          ]),
        ],
      },
      noscriptHtml: buildNoscript({
        heading: 'Shop CHASKA Roasted Makhana Collections',
        summary: description,
        paragraphs: products.map(p => `${p.flavour}: ${p.tagline}`),
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path.startsWith('/products/')) {
    const handle = path.slice('/products/'.length);
    const prod = products.find(p => p.handle === handle);
    if (prod) {
      const title = `${prod.title} Roasted Makhana | CHASKA`;
      const description = `${prod.description} Shop ${prod.title} gourmet makhana online at CHASKA.`;
      const ogImage = `${SITE_URL}${prod.image}`;
      const graph = [
        ORGANIZATION_SCHEMA,
        makeProductSchema(prod),
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
          { name: prod.title, path: `/products/${prod.handle}` },
        ]),
      ];
      if (prod.faq?.length) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: prod.faq.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        });
      }
      return {
        path,
        title,
        description,
        keywords: `Chaska ${prod.title} makhana, Snack Chaska ${prod.title}, Chaska Snacks, roasted fox nuts`,
        canonicalUrl,
        robots: baseRobots,
        ogType: 'product',
        ogImage,
        ogImageAlt: `CHASKA ${prod.title} roasted makhana pouch and jar`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': graph,
        },
        noscriptHtml: buildNoscript({
          heading: `CHASKA ${prod.title} Roasted Makhana`,
          summary: prod.description,
          paragraphs: [
            prod.tagline,
            ...(prod.highlights || []),
            prod.ingredients ? `Ingredients: ${prod.ingredients.join(', ')}` : '',
          ].filter(Boolean),
          faqItems: prod.faq || [],
          links: DEFAULT_NAV_LINKS,
        }),
      };
    }
  }

  if (path === '/about') {
    const title = 'Our Story — Mithila Bihar to Modern Snacking | CHASKA';
    const description = 'Discover how CHASKA sources 6-suta Grade-A lotus seeds from Mithila, Bihar and slow-roasts them with bold Indian pantry spices.';
    return {
      path,
      title,
      description,
      keywords: 'Chaska story, Snack Chaska Bihar makhana, Mithila fox nuts, air-roasted makhana brand',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: `${SITE_URL}/images/chaska-hand-pour.jpg`,
      ogImageAlt: 'Hand pouring slow-roasted CHASKA makhana',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'AboutPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Our Story', path: '/about' },
          ]),
        ],
      },
      noscriptHtml: buildNoscript({
        heading: 'Our Story — CHASKA',
        summary: description,
        paragraphs: [
          'Harvested in the freshwater wetlands of Mithila, Bihar using 6-suta Grade-A lotus seeds, slow-roasted in radiant dry ovens without deep-frying.',
        ],
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path === '/b2b') {
    const title = 'Corporate Gifting & Bulk Orders | CHASKA';
    const description = 'Custom corporate gifting hampers, wedding favours, office pantry packs, and bulk roasted makhana by CHASKA. Pan-India delivery from Noida & Bihar.';
    return {
      path,
      title,
      description,
      keywords: 'Chaska B2B, Chaska Snacks corporate gifting, wholesale makhana India, healthy office pantry snacks',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: `${SITE_URL}/images/chaska-yellow-basket.jpg`,
      ogImageAlt: 'CHASKA gifting assortment basket',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
          {
            '@type': 'Service',
            name: 'CHASKA Corporate Gifting & Bulk Makhana Supply',
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: 'India',
            description,
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'B2B & Corporate Gifting', path: '/b2b' },
          ]),
        ],
      },
      noscriptHtml: buildNoscript({
        heading: 'Corporate Gifting & Bulk Orders — CHASKA',
        summary: description,
        paragraphs: ['Contact snackchaska@gmail.com for custom corporate hampers, GST invoicing, and bulk makhana packs starting from 50 units.'],
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path === '/faq') {
    const title = 'Frequently Asked Questions | CHASKA';
    const description = 'Answers to common questions about CHASKA slow-roasted gourmet makhana ingredients, calories, vegan options, shipping across India, and bulk gifting.';
    return {
      path,
      title,
      description,
      keywords: 'Chaska FAQ, Snack Chaska shipping, roasted makhana calories vegan gluten free',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: 'CHASKA roasted makhana FAQ guide',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            mainEntity: ALL_FAQS.map(item => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'FAQs', path: '/faq' },
          ]),
        ],
      },
      noscriptHtml: buildNoscript({
        heading: 'Frequently Asked Questions — CHASKA',
        summary: description,
        faqItems: ALL_FAQS.map(item => [item.q, item.a]),
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path === '/contact') {
    const title = 'Contact CHASKA | Support & Wholesale';
    const description = 'Reach CHASKA at snackchaska@gmail.com in Noida & New Delhi for customer support, retail enquiries, and B2B orders.';
    return {
      path,
      title,
      description,
      keywords: 'contact Chaska, Snack Chaska email, Chaska Snacks Noida New Delhi',
      canonicalUrl,
      robots: baseRobots,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: 'Contact CHASKA',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'ContactPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            mainEntity: { '@id': `${SITE_URL}/#organization` },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ],
      },
      noscriptHtml: buildNoscript({
        heading: 'Contact CHASKA',
        summary: description,
        paragraphs: ['Email: snackchaska@gmail.com', 'Location: CHASKA Snacks, Noida & New Delhi, India'],
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  if (path.startsWith('/policies/')) {
    const slug = path.slice('/policies/'.length);
    const pol = policies[slug];
    if (pol) {
      const title = `${pol.title} | CHASKA`;
      const description = pol.intro;
      return {
        path,
        title,
        description,
        keywords: `CHASKA ${pol.title}, snackchaska.shop ${slug}`,
        canonicalUrl,
        robots: baseRobots,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: `CHASKA ${pol.title}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ORGANIZATION_SCHEMA,
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: title,
              description,
              isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            makeBreadcrumb([
              { name: 'Home', path: '/' },
              { name: pol.title, path },
            ]),
          ],
        },
        noscriptHtml: buildNoscript({
          heading: `${pol.title} — CHASKA`,
          summary: pol.intro,
          paragraphs: pol.sections.map(([sTitle, body]) => `${sTitle}: ${body}`),
          links: DEFAULT_NAV_LINKS,
        }),
      };
    }
  }

  if (path === '/cart') {
    return {
      path,
      title: 'Shopping Bag | CHASKA',
      description: 'Review your CHASKA roasted makhana bag.',
      keywords: 'CHASKA bag, Snack Chaska cart',
      canonicalUrl: `${SITE_URL}/cart`,
      robots: 'noindex, follow',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: 'CHASKA shopping bag',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [ORGANIZATION_SCHEMA],
      },
      noscriptHtml: buildNoscript({
        heading: 'Shopping Bag — CHASKA',
        summary: 'Review your selected CHASKA roasted makhana packs or continue browsing collections.',
        links: DEFAULT_NAV_LINKS,
      }),
    };
  }

  return {
    path,
    title: 'Page Not Found | CHASKA',
    description: 'Explore CHASKA slow-roasted gourmet makhana flavours and collections.',
    keywords: 'CHASKA, Snack Chaska, Chaska Snacks',
    canonicalUrl: `${SITE_URL}${path}`,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'CHASKA roasted makhana',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [ORGANIZATION_SCHEMA],
    },
    noscriptHtml: buildNoscript({
      heading: 'Page Not Found — CHASKA',
      summary: 'Explore our four fresh-roasted makhana flavours on CHASKA.',
      links: DEFAULT_NAV_LINKS,
    }),
  };
}

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoToDom(pathname) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(pathname);
  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords);
  upsertMeta('name', 'robots', seo.robots);
  upsertLink('canonical', seo.canonicalUrl);

  upsertMeta('property', 'og:site_name', BRAND_NAME);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);

  let scriptEl = document.getElementById('chaska-jsonld');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'chaska-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(seo.jsonLd);
}
