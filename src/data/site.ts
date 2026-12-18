// ─────────────────────────────────────────────────────────────
//  ELAVENTAH — all editable site content lives in this file.
//  Change contact details, prices, projects and FAQs here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Elaventah',
  legalName: 'Elaventah Web Studio',
  url: 'https://elaventah.com',
  tagline: 'Websites that close the deal.',
  motto: 'Your vision. Our craft. One handshake.',
  description:
    'Elaventah is a website design and development studio based in Kerala. We build fast, beautiful, SEO-ready websites for growing businesses, starting at ₹2,999. You only pay once you are happy with the result.',
  // TODO: replace with your real contact details before going live
  email: 'hello@elaventah.com',
  phone: '+91 90616 64606',
  whatsapp: '919061664606', // country code + number, digits only
  // TODO: add your town/city, e.g. 'Kochi'
  city: '',
  region: 'Kerala',
  location: 'Kerala, India · Working with clients across India and abroad',
  languages: ['Malayalam', 'English'],
  country: 'IN',
  founded: '2026',
  // Optional: free key from https://web3forms.com to receive contact-form emails.
  // Leave empty and the form opens WhatsApp with the message pre-filled instead.
  web3formsKey: '',
};

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Packages', href: '/packages/' },
  { label: 'Process', href: '/process/' },
  { label: 'About', href: '/about/' },
];

export type Pkg = {
  id: string;
  name: string;
  price: number | null;
  priceLabel?: string;
  unit: string;
  blurb: string;
  pages: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

export const packages: Pkg[] = [
  {
    id: 'launch',
    name: 'Launch',
    price: 2999,
    unit: 'one-time',
    pages: '1-page website',
    blurb: 'A sharp single-page site that gets your business online and makes it look trustworthy.',
    features: [
      'Custom one-page design',
      'Works on mobile, tablet and desktop',
      'WhatsApp and call buttons',
      'Contact form',
      'Basic on-page SEO and Google indexing',
      'Deployed to your domain',
      '2 rounds of changes',
      '30 days of free support',
    ],
    cta: 'Start with Launch',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 7999,
    unit: 'one-time',
    pages: 'Up to 3 pages',
    blurb: 'A full business website with room to explain what you do, show your work and win enquiries.',
    features: [
      'Everything in Launch',
      'Up to 3 custom pages (e.g. Home, Services, Contact)',
      'Scroll animations and micro-interactions',
      'Complete SEO setup: meta tags, sitemap, schema markup',
      'Google Business Profile and Search Console setup',
      'Speed-optimised for 90+ PageSpeed scores',
      '3 rounds of changes',
      '60 days of free support',
    ],
    featured: true,
    cta: 'Choose Growth',
  },
  {
    id: 'custom',
    name: 'Custom',
    price: null,
    priceLabel: "Let's talk",
    unit: 'quoted per project',
    pages: 'Any size',
    blurb: 'For larger sites, online stores, booking systems, dashboards and anything built to your exact spec.',
    features: [
      'Unlimited pages',
      'E-commerce and online payments',
      'Content management or admin panel',
      'Booking, enquiry and WhatsApp workflows',
      'Third-party integrations and APIs',
      'Advanced SEO and analytics',
      'Priority support plan',
      'Dedicated project lead',
    ],
    cta: 'Get a quote',
  },
];

export const process = [
  {
    n: '01',
    title: 'Gather requirements',
    short: 'We listen first.',
    body: 'A relaxed call or chat to understand your business, your customers and what success looks like. We collect your content, references and must-haves.',
  },
  {
    n: '02',
    title: 'Live demo',
    short: 'See it before you commit.',
    body: 'We design and build a working demo of your site and share a private link, so you can click through it on your own phone instead of imagining it from a mockup.',
  },
  {
    n: '03',
    title: 'Refine',
    short: 'Your feedback, built in.',
    body: 'Tell us what to change. Copy, colours, layout, photos: we refine the demo with you, round by round.',
  },
  {
    n: '04',
    title: 'Approval',
    short: 'Nothing ships without your yes.',
    body: 'Once every page feels right, you give the final sign-off. You stay in control of the result.',
  },
  {
    n: '05',
    title: 'Deploy to your domain',
    short: 'Live, fast and secure.',
    body: 'We launch on your domain with HTTPS, connect analytics, submit your sitemap to Google and check every page on real devices.',
  },
  {
    n: '06',
    title: 'Handover',
    short: 'It is yours.',
    body: 'You receive every login, file and credential, plus a short walkthrough of anything you will manage yourself.',
  },
  {
    n: '07',
    title: 'You are happy, then you pay',
    short: 'Pay for results, not promises.',
    body: 'Payment comes after you have seen your finished site live and you are happy with it. That is how sure we are of the work.',
  },
  {
    n: '08',
    title: 'Ongoing IT support',
    short: 'A handshake lasts.',
    body: 'We stay on call for updates, fixes, new pages and advice, so your website keeps working as hard as you do.',
  },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  points: { h: string; p: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  icon: string; // svg path d
};

export const services: Service[] = [
  {
    slug: 'website-design',
    title: 'Website Design',
    short: 'Distinctive, conversion-focused design that makes your brand look like the obvious choice.',
    metaTitle: 'Website Design Company in Kerala | Custom, Mobile-First',
    metaDescription:
      'Custom website design that looks premium on every screen and turns visitors into enquiries. No templates. Packages from ₹2,999.',
    intro:
      'Your website is often the first handshake a customer has with your business. We design custom sites, never templates, that feel premium, read clearly and guide visitors toward one thing: getting in touch.',
    points: [
      { h: 'Designed around your customer', p: 'We start from who your buyers are and what they need to see before they trust you, then shape every section around that journey.' },
      { h: 'Mobile-first by default', p: 'Most of your visitors arrive on a phone. Every layout is designed for small screens first and then expanded for tablets and desktops.' },
      { h: 'Brand that feels expensive', p: 'Considered typography, spacing and motion give even a small business the presence of a much larger one.' },
      { h: 'Built to convert', p: 'Clear calls to action, WhatsApp shortcuts and trust signals placed exactly where people decide.' },
    ],
    deliverables: ['Custom layout for every page', 'Typography and colour system', 'Responsive design for all devices', 'Micro-interactions and motion', 'Accessible contrast and structure'],
    faqs: [
      { q: 'Do you use templates?', a: 'No. Every site is designed for the business it represents. We may reuse proven patterns, but the design is yours.' },
      { q: 'Can you work with my existing logo and colours?', a: 'Yes. We build on your existing brand, or help refine it if it needs a refresh.' },
    ],
    icon: 'M4 5h16v11H4zM8 20h8M12 16v4',
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    short: 'Modern, lightning-fast sites engineered with today’s best web technology.',
    metaTitle: 'Website Development Company in Kerala | Fast & SEO-Ready',
    metaDescription:
      'Website development with modern frameworks like Astro and Next.js. Fast loading, secure, SEO-ready and easy to grow. Pay only after approval.',
    intro:
      'We engineer websites with modern frameworks such as Astro and Next.js, not bloated page builders. The result loads in a blink, ranks better and is ready to grow with your business.',
    points: [
      { h: 'Performance first', p: 'Pre-rendered pages, optimised images and minimal JavaScript mean pages that load almost instantly, even on slower mobile networks.' },
      { h: 'Secure by design', p: 'Static and serverless architectures mean far fewer moving parts to attack, plus HTTPS on every page.' },
      { h: 'Built to scale', p: 'Add pages, a blog, a CMS or an online store later without starting again.' },
      { h: 'Clean handover', p: 'Readable code, documented setup and every credential handed to you.' },
    ],
    deliverables: ['Modern framework build (Astro or Next.js)', 'Hosting and domain setup', 'Analytics and Search Console', 'Contact and WhatsApp integrations', 'Code and credentials handover'],
    faqs: [
      { q: 'Where will my site be hosted?', a: 'Usually on a fast global platform such as Vercel, Netlify or Cloudflare Pages, often on their free tier for small sites. We set it up on your account so you own it.' },
      { q: 'Can I edit content myself?', a: 'Yes. On Custom projects we can add a simple content management system so you can update text and photos without code.' },
    ],
    icon: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14',
  },
  {
    slug: 'ecommerce-websites',
    title: 'E-commerce Websites',
    short: 'Online stores that make buying feel effortless, from catalogue to checkout.',
    metaTitle: 'E-commerce Website Development in Kerala | Online Stores',
    metaDescription:
      'E-commerce websites with smooth checkout, online payments, inventory and order management. Custom online stores built to sell.',
    intro:
      'From a focused catalogue to a full online store, we build shops where products look their best and checkout takes seconds, with payments that land straight in your account.',
    points: [
      { h: 'Checkout that converts', p: 'Fewer steps, clear pricing and trusted payment options reduce abandoned carts.' },
      { h: 'Payments built in', p: 'UPI, cards and net banking through gateways such as Razorpay or Stripe.' },
      { h: 'Easy to manage', p: 'Add products, update stock and track orders from a simple dashboard.' },
      { h: 'Product SEO', p: 'Structured product data so your items can appear richly in Google results.' },
    ],
    deliverables: ['Product catalogue and filters', 'Cart and checkout', 'Payment gateway integration', 'Order notifications', 'Admin dashboard'],
    faqs: [
      { q: 'Which payment gateways do you support?', a: 'Razorpay, Stripe, PayPal and most gateways with a public API. We will recommend the best fit for your country and customers.' },
      { q: 'Is e-commerce part of the Growth package?', a: 'Online stores are quoted under the Custom package, because the scope depends on product count and features.' },
    ],
    icon: 'M3 4h2l2.4 11h11.2L21 8H6.2M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z',
  },
  {
    slug: 'seo',
    title: 'SEO & Google Visibility',
    short: 'Technical and on-page SEO that helps the right customers find you on Google and AI search.',
    metaTitle: 'SEO Services in Kerala | Technical & Local SEO',
    metaDescription:
      'SEO services that get your website found: technical SEO, schema markup, Google Business Profile, Search Console and content that ranks.',
    intro:
      'A beautiful website nobody finds is a brochure in a drawer. Every site we build is technically optimised for search from day one, and we can keep growing your visibility after launch.',
    points: [
      { h: 'Technical foundations', p: 'Fast pages, clean HTML, sitemaps, canonical tags and structured data that search engines understand.' },
      { h: 'Local SEO', p: 'Google Business Profile setup and local signals so nearby customers find you first.' },
      { h: 'Content that ranks', p: 'Page titles, headings and copy written around what your customers actually search for.' },
      { h: 'Ready for AI search', p: 'Clear, structured answers that assistants and AI overviews can understand and cite.' },
    ],
    deliverables: ['Keyword and competitor research', 'Meta titles and descriptions', 'Schema markup (JSON-LD)', 'Search Console and sitemap', 'Google Business Profile'],
    faqs: [
      { q: 'How long does SEO take?', a: 'Technical fixes take effect as soon as Google recrawls your site, often within days. Ranking for competitive searches usually takes a few months of consistent work.' },
      { q: 'Can you guarantee first place on Google?', a: 'No honest agency can. What we guarantee is a technically excellent site and a clear, measurable plan.' },
    ],
    icon: 'M11 4a7 7 0 105.3 11.6L21 20M8 11h6M11 8v6',
  },
  {
    slug: 'landing-pages',
    title: 'Landing Pages',
    short: 'Single-purpose pages for launches, ads and campaigns, built to turn clicks into customers.',
    metaTitle: 'Landing Page Design in Kerala | Campaign Pages That Convert',
    metaDescription:
      'High-converting landing pages for ads, launches and events. Fast, focused and designed to turn clicks into enquiries. From ₹2,999.',
    intro:
      'When you are paying for every click, the page people land on decides your return. We build focused landing pages with one message, one action and no distractions.',
    points: [
      { h: 'One goal per page', p: 'Every element points toward a single action: call, book, buy or enquire.' },
      { h: 'Fast for ads', p: 'Quick pages improve ad quality scores and lower your cost per click.' },
      { h: 'Tracking ready', p: 'Meta Pixel, Google Ads and analytics events set up so you can measure results.' },
      { h: 'Quick turnaround', p: 'Campaign pages can go from brief to live in a matter of days.' },
    ],
    deliverables: ['Conversion-focused copy structure', 'Lead form or WhatsApp capture', 'Ad and analytics tracking', 'A/B-ready sections'],
    faqs: [
      { q: 'Which package fits a landing page?', a: 'Most landing pages fit the Launch package at ₹2,999.' },
    ],
    icon: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  },
  {
    slug: 'website-maintenance',
    title: 'Maintenance & IT Support',
    short: 'Updates, fixes, backups and advice, so your site never goes stale.',
    metaTitle: 'Website Maintenance & IT Support in Kerala',
    metaDescription:
      'Ongoing website maintenance and IT support: content updates, fixes, security, backups, uptime and expert advice when you need it.',
    intro:
      'Our handshake does not end at launch. We keep your website current, secure and running smoothly, and we are a message away when you need help.',
    points: [
      { h: 'Content updates', p: 'New offers, prices, photos or pages, sent to us and done.' },
      { h: 'Security and uptime', p: 'Monitoring, dependency updates and SSL renewals handled for you.' },
      { h: 'Performance checks', p: 'Regular speed and SEO health checks so you keep your rankings.' },
      { h: 'Real people', p: 'Talk directly to the team that built your site, not a ticket queue.' },
    ],
    deliverables: ['Content and page updates', 'Monitoring and backups', 'Bug fixes', 'Monthly health check', 'Priority WhatsApp support'],
    faqs: [
      { q: 'Is support included?', a: 'Every package includes a free support period after launch. After that, flexible care plans are available.' },
    ],
    icon: 'M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  },
];

export type Work = {
  slug: string;
  name: string;
  client: string;
  url?: string;
  category: string;
  location: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  scope: string[];
  palette: [string, string, string]; // bg, accent, ink for generated cover art
  motif: 'ink' | 'snow' | 'steel';
  // Optional real screenshot, e.g. '/work/prav-ink.webp' (put the file in public/work/). Replaces the drawn cover.
  image?: string;
};

export const works: Work[] = [
  {
    slug: 'prav-ink-tattoos',
    name: 'Prav Ink Tattoos',
    client: 'Prav Ink Tattoos',
    url: 'https://pravinktattoo.com',
    category: 'Tattoo studio',
    location: 'Goa, India',
    year: '2026',
    summary: 'A bold, portfolio-led website for a Goa tattoo studio, with a content studio the owner uses to keep the work fresh.',
    challenge: 'A tattoo studio sells on its portfolio and its vibe. The studio needed a site that felt as considered as the art, and that the owner could update without help.',
    solution: 'We designed a dark, gallery-style experience that lets every piece breathe, and paired it with a separate Sanity Studio admin panel so new work, artists and offers can be published in minutes.',
    stack: ['Next.js', 'Sanity CMS', 'Vercel'],
    scope: ['Design', 'Development', 'Admin panel', 'SEO', 'Ongoing support'],
    palette: ['#0d0d0f', '#c8312b', '#f1ece4'],
    motif: 'ink',
  },
  {
    slug: 'shahi-kashmir-tour-and-travels',
    name: 'Shahi Kashmir',
    client: 'Shahi Kashmir Tour and Travels',
    category: 'Tours & travel',
    location: 'Kashmir, India',
    year: '2026',
    summary: 'An editorial, photo-led travel site for a Kashmir tour operator, built around the cold and snow of the valley.',
    challenge: 'Travellers compare many operators. The agency needed a premium look and a booking path simple enough for anyone to follow.',
    solution: 'An editorial, luxury-travel design with packages and destination pages, all managed from a CMS. Every package ends in a one-tap WhatsApp booking request.',
    stack: ['Next.js', 'Sanity CMS', 'Vercel'],
    scope: ['Design', 'Development', 'CMS', 'WhatsApp booking', 'SEO'],
    palette: ['#0e1a24', '#9cc7e4', '#f4f7fa'],
    motif: 'snow',
  },
  {
    slug: 'fusionmech',
    name: 'Fusionmech',
    client: 'Fusionmech',
    category: 'Metal fabrication',
    location: 'Industrial',
    year: '2026',
    summary: 'A 20-page industrial website presenting a metal fabrication company’s divisions, services and capabilities.',
    challenge: 'Industrial buyers want depth and proof of capability. The company needed a credible, content-rich site covering many divisions without feeling cluttered.',
    solution: 'A structured 20-page site with eight division pages and six service pages, custom shop-drawing style illustrations and a clear route to enquiries and careers.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    scope: ['Information architecture', 'Design', 'Development', 'Illustration'],
    palette: ['#15171a', '#e07a2e', '#e9ecef'],
    motif: 'steel',
  },
];

export const faqs = [
  { q: 'How much does a website cost?', a: 'Our Launch package for a one-page website is ₹2,999 and our Growth package for up to three pages is ₹7,999. Larger sites, online stores and custom features are quoted under the Custom package after a free consultation.' },
  { q: 'Do I really pay only after I am happy?', a: 'Yes. We build a demo, refine it with you, and deploy it to your domain. Payment is due once you have approved the finished site.' },
  { q: 'How long does it take to build a website?', a: 'A Launch site typically takes a few days, and a Growth site around one to two weeks, depending on how quickly content and feedback come in. Custom projects get a timeline in the proposal.' },
  { q: 'Do you provide the domain and hosting?', a: 'We help you buy a domain in your own name and deploy to fast, reliable hosting. Small static sites can often be hosted for free on platforms such as Vercel, Netlify or Cloudflare.' },
  { q: 'Will my website be mobile-friendly and SEO-ready?', a: 'Always. Every site is designed mobile-first, built for speed and set up with meta tags, sitemaps and structured data so Google can understand it.' },
  { q: 'Can I update the website myself?', a: 'For Custom projects we can add a content management system or admin panel so you can edit text, images and listings without code.' },
  { q: 'What happens after launch?', a: 'We hand over all logins and files, and support you for free for 30 to 60 days depending on your package. After that, flexible maintenance and IT support is available.' },
  { q: 'Where are you based?', a: 'We are based in Kerala, India, and work with clients across India and abroad over WhatsApp, phone, email and video calls. We are happy to talk in Malayalam or English.' },
];

export const marquee = ['Website Design', 'Development', 'E-commerce', 'SEO', 'Landing Pages', 'IT Support', 'Brand Presence', 'Performance'];

// ─── Client reviews ───────────────────────────────────────────
// Only add real reviews you have permission to use. The section
// stays hidden until at least one is added.
export const testimonials: { quote: string; name: string; business: string; work?: string }[] = [
  // { quote: 'Exactly what we wanted…', name: 'Pravin', business: 'Prav Ink Tattoos, Goa', work: 'prav-ink-tattoos' },
];

// ─── Team ─────────────────────────────────────────────────────
// Add each person with a square photo in public/team/. Hidden until filled.
export const team: { name: string; role: string; photo?: string; bio?: string }[] = [
  // { name: 'Rahul', role: 'Founder & Lead Developer', photo: '/team/rahul.webp', bio: 'Builds core banking software by day…' },
];

export const waLink = (text = 'Hi Elaventah, I would like a website.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = () => `tel:${site.phone.replace(/\s/g, '')}`;

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
