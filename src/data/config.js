/* =====================================================================
   webclay - SITE CONFIG
   Edit this file to update clients, projects, stats, testimonials,
   contact delivery and links. No component changes needed.
   ===================================================================== */

export const SITE = {
  email: 'webclaystudio@gmail.com',          // e.g. 'hello@webclay.studio' - '' shows a placeholder
  whatsapp: '',       // WhatsApp number with country code, digits only, e.g. '919876543210' (India = 91)
  whatsappMsg: 'Hi webclay, I would like to discuss a project.',
  bookingUrl: '',     // e.g. Calendly / Cal.com link. '' = button opens the form's call option
  form: {
    endpoint: '',     // e.g. 'https://formspree.io/f/xxxx' or your API. Receives JSON via POST.
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  },
  socials: [          // add a url to make each one a live link
    { name: 'Instagram', url: '' },
    { name: 'LinkedIn', url: '' },
    { name: 'Behance', url: '' },
    { name: 'Dribbble', url: '' },
  ],
}

/* Clients - name, logo (image path, optional), url (opens in new tab).
   Until a logo is added the name is shown with a small shape. To add a logo,
   drop the file in /public/clients and set e.g. logo: '/clients/yield.svg'. */
const client = (name, logo = '', url = '') => ({ name, logo, url, placeholder: false })
export const CLIENTS = [
  client('Yield'),
  client('Livetenders'),
  client('DANNAC Healthcare'),
  client('UCH.AI'),
  client('Sannverse Railtech'),
  client('Greenleap Energy'),
  client('Stratables'),
  client('Eastman'),
]

/* Projects - art: built-in illustration key (web | brand | social | uiux | video)
   or set image: '/work/project.jpg' (put files in /public/work). */
export const PROJECTS = [
  { art: 'web', tone: '#315BFF', ink: '#fff', category: 'Website Design & Development', name: 'Website project', client: 'Client name', desc: 'Sample layout. Describe the brief, what you built and the outcome.', url: '', caseStudy: '', sample: true },
  { art: 'brand', tone: '#E10613', ink: '#fff', category: 'Brand Identity & Visual Systems', name: 'Identity project', client: 'Client name', desc: 'Sample layout. Logo, stationery, packaging and merchandise applications.', url: '', caseStudy: '', sample: true },
  { art: 'social', tone: '#101014', ink: '#fff', category: 'Social Media & Campaign Design', name: 'Campaign project', client: 'Client name', desc: 'Sample layout. Campaign visuals and a reusable content system.', url: '', caseStudy: '', sample: true },
  { art: 'uiux', tone: '#EAF0FF', ink: '#101014', category: 'UI/UX & Digital Products', name: 'Product project', client: 'Client name', desc: 'Sample layout. Research-led product flows and interface design.', url: '', caseStudy: '', sample: true },
  { art: 'video', tone: '#F5F5F2', ink: '#101014', category: 'Creative Content & Video', name: 'Film project', client: 'Client name', desc: 'Sample layout. Brand film and promotional edits.', url: '', caseStudy: '', sample: true },
]

/* Statistics - set verified: true once the figure is real.
   Unverified figures display "-" with a placeholder badge. */
export const STATS = [
  { value: 0, suffix: '+', label: 'Projects Delivered', sub: 'Websites, brands and campaigns', verified: false },
  { value: 0, suffix: '+', label: 'Brands Collaborated With', sub: 'Startups to established businesses', verified: false },
  { value: 0, suffix: '+', label: 'Digital Experiences Created', sub: 'Sites, products and content', verified: false },
  { value: 0, suffix: '%', label: 'Client Satisfaction', sub: 'Measured from client feedback', verified: false },
]

/* Testimonials - add genuine feedback only (with permission).
   { quote, name, company, photo?, link? }. While empty, template cards show. */
export const TESTIMONIALS = [
  { brand: 'Livetender.ai', quote: 'Webclay understood our vision and turned it into an identity that truly represents us. Every detail felt thoughtful, especially the story behind the logo.', name: 'Rohit', company: 'Co-founder, Livetender.ai' },
  { brand: 'Yield', quote: 'From branding to app UI, everything came together beautifully. The prototype genuinely felt like using the real product.', name: 'Gaurav Jaiswal', company: 'Founder, Yield' },
  { brand: 'Sannverse Railtech', quote: 'Webclay understood our vision and translated it into a professional digital experience that truly represents our business.', name: 'Murli Krishna Yadav', company: 'DGM Business Development, Sannverse Railtech' },
]

export const BUDGETS = ['Under ₹25,000', '₹25,000-₹75,000', '₹75,000-₹1,50,000', '₹1,50,000+', 'Not sure yet']
export const NEEDS = ['Website', 'Branding', 'UI/UX', 'Social Media', 'Video', 'Something Else']
export const TIMES = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']

export const SERVICES = [
  ['Website Design & Development', 'Custom, mobile-friendly and fast-loading business websites, built with clean code and SEO-ready structure to turn visitors into enquiries.'],
  ['Logo & Brand Identity Design', 'Memorable logos, colour and typography systems and brand guidelines that make your business look professional and build trust.'],
  ['UI/UX Design', 'User-friendly website, web app and mobile app design, from wireframes to clickable prototypes, built around how real customers behave.'],
  ['Social Media & Creative Design', 'Scroll-stopping social media posts, campaign creatives and ad designs that keep your brand consistent and easy to recognise.'],
  ['Video & Content Production', 'Brand films, promo videos, reels and short-form content that explain what you do and tell your story.'],
  ['Digital Strategy & Consulting', 'Market research, positioning and creative direction to help you plan your website, brand and online presence with confidence.'],
]

export const STEPS = [
  ['Discover', 'We understand your business, audience, goals and challenges.'],
  ['Research', 'We study your market, competitors and opportunities to identify the right direction.'],
  ['Strategise & Design', 'We develop the visual direction, structure, wireframes and design system.'],
  ['Build & Refine', 'We develop the experience, test functionality and refine every important detail.'],
  ['Launch & Support', 'We launch your website and provide the support needed to keep it performing.'],
]

export const FAQS = [
  ['What services does webclay offer?', 'webclay is a digital creative agency offering website design and development, logo and brand identity design, UI/UX design, social media and campaign design, video and content production, and digital strategy. Work with us on one service or bring us in end to end.'],
  ['How do you approach a new website or branding project?', 'Every project starts with discovery. We learn about your business, audience and goals, research your market and competitors, then move through strategy and design, development and refinement, and launch. You see work at each stage, and nothing moves forward without your input.'],
  ['How long does it take to design and develop a website?', 'It depends on scope. A focused business website usually takes a few weeks; larger sites, e-commerce stores or custom features take longer. After the discovery call we share a timeline with clear milestones.'],
  ['Do you build websites for startups and small businesses?', 'Yes. We design websites and brands for startups, small businesses and growing companies, and shape the scope around where you are now and what will make the biggest difference to your business.'],
  ['Will my website be mobile friendly and SEO ready?', 'Always. Every website is fully responsive, tested across common devices and browsers, and built with clean semantic code, sensible page structure and optimised titles and descriptions, giving it a strong foundation to load fast and rank on Google.'],
  ['Can you redesign my existing website?', 'Absolutely. We review what works and what doesn’t, keep what has value (including content and search rankings), and rebuild the experience around your current goals, with a modern design, better speed and a clearer path to enquiries.'],
  ['Do you help with domain, hosting and support after launch?', 'Yes. We help you choose and set up a domain and hosting, make sure the site is secure and fast, and offer ongoing maintenance for updates, content changes and performance checks. If you already have a provider, we work with it.'],
  ['How much does a website or logo design cost?', 'The cost depends on the scope, pages, features and timeline. After discovery we send a clear proposal with scope, timeline and cost. Projects are usually split into milestone payments, and anything outside the agreed scope is discussed with you first.'],
]
