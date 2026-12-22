export type ServiceId =
  | 'content'
  | 'advertising'
  | 'marketing'
  | 'management'
  | 'events'
  | 'web'
  | 'public-relations'
  | 'strategy';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  slug: string;
  tagline: string;
  summary: string;
  problemSolved: string;
  deliverables: string[];
  engagementSteps: string[];
  faqs: { q: string; a: string }[];
  featured?: boolean;
  coreBlueprint: boolean;
}

export type WorkCategory =
  | 'all'
  | 'media'
  | 'brand'
  | 'events'
  | 'web'
  | 'pr';

export interface WorkHighlight {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  industry: string;
  statusLabel: string;
  visualVariant:
    | 'resort-film'
    | 'culture-night'
    | 'sikkimova'
    | 'cafe-brand'
    | 'founders-summit'
    | 'organic-store';
  yearLabel: string;
  serviceId: ServiceId;
  brief: string;
  approach: string;
  deliverables: string[];
  note: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface EcosystemNode {
  id: string;
  title: string;
  description: string;
  intendedConnections: string[];
}

export const BRAND_LOGO_SRC = '/assets/aistudio/image_5e915a28.png';
export const INSTAGRAM_URL = 'https://www.instagram.com/sikkimflux';

export const CORE_VALUES: string[] = [
  'Creativity',
  'Innovation',
  'Professionalism',
  'Transparency',
  'Accountability',
  'Collaboration',
  'Quality',
  'Commitment',
  'Sustainable Growth',
];

export const INDUSTRIES: { group: string; items: string[] }[] = [
  {
    group: 'Hospitality & Travel',
    items: ['Hotels', 'Homestays', 'Restaurants', 'Cafés', 'Tourism Businesses', 'Travel Agencies'],
  },
  {
    group: 'Institutions & Social',
    items: ['Educational Institutions', 'Healthcare Organizations', 'Government Institutions', 'NGOs'],
  },
  {
    group: 'Commerce & Growth',
    items: ['Retail Businesses', 'Startups', 'Corporate Companies', 'Local Entrepreneurs'],
  },
  {
    group: 'Culture & Creators',
    items: ['Artists', 'Influencers', 'Event Organizers', 'Cultural Collectives'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'content',
    index: '01',
    title: 'Content Creation & Media Production',
    shortTitle: 'Content',
    slug: 'content',
    tagline: 'Cinematic storytelling built to hold attention across every screen.',
    summary:
      'Photography, videography, commercial advertisements, Instagram Reels, promotional videos, corporate documentaries, graphic design, animation, scriptwriting, and post-production.',
    problemSolved:
      'Generic, inconsistent visuals fail to communicate quality or earn trust. We handle creative direction from script to final master cut so your brand looks unmistakable.',
    deliverables: [
      'Commercial photography & campaign stills',
      'Videography & promotional films',
      'Instagram Reels & short-form vertical storytelling',
      'Commercial advertisements & corporate documentaries',
      'Graphic designing & motion animation',
      'Scriptwriting, editing & color grading',
    ],
    engagementSteps: [
      'Creative brief, storyboarding & shot-list planning',
      'On-location or studio production coordination',
      'Editing, sound, motion design & revision rounds',
      'Platform-ready exports for Instagram, web & broadcast',
    ],
    faqs: [
      {
        q: 'Do you travel across Sikkim for shoots?',
        a: 'Yes. Travel, accommodation, and third-party equipment or location fees are scoped transparently and separated in each tailored quotation.',
      },
      {
        q: 'Can we book recurring monthly Reels and photography?',
        a: 'Yes. We structure tailored monthly content production retainers around your campaign calendar and channel goals.',
      },
    ],
    featured: true,
    coreBlueprint: true,
  },
  {
    id: 'advertising',
    index: '02',
    title: 'Advertising',
    shortTitle: 'Ads',
    slug: 'advertising',
    tagline: 'Targeted campaigns that convert regional and national attention into enquiries.',
    summary:
      'Digital advertising, Meta Ads, Google Ads, outdoor advertising, promotional campaigns, influencer advertising, lead generation, media planning, and campaign management.',
    problemSolved:
      'Unstructured ad spend wastes budget on the wrong audience. We align campaign creative, targeting, media planning, and ongoing reporting with real commercial objectives.',
    deliverables: [
      'Meta Ads (Instagram & Facebook) campaign setup & management',
      'Google Ads search & display lead generation',
      'Outdoor advertising & regional promotional campaigns',
      'Influencer advertising & creator collaborations',
      'Advertisement production & ad creative testing',
      'Media planning, strategy & transparent reporting',
    ],
    engagementSteps: [
      'Audience definition & channel allocation plan',
      'Ad creative production & landing path review',
      'Launch, optimization & budget pacing',
      'Performance reporting & next-cycle refinements',
    ],
    faqs: [
      {
        q: 'Is ad spend included in your service fee?',
        a: 'No. Paid media spend on Meta, Google, or outdoor placements is kept strictly separate from agency planning and management fees.',
      },
      {
        q: 'Do you guarantee a specific number of leads or sales?',
        a: 'No. We never make fabricated or guaranteed growth promises; instead we focus on structured testing, clear tracking, and transparent optimization.',
      },
    ],
    coreBlueprint: true,
  },
  {
    id: 'marketing',
    index: '03',
    title: 'Marketing & Branding',
    shortTitle: 'Marketing',
    slug: 'marketing',
    tagline: 'Distinctive positioning and growth strategies grounded in local market insight.',
    summary:
      'Digital marketing, social media marketing, traditional marketing, brand development, positioning, identity, market research, competitor analysis, and product launches.',
    problemSolved:
      'Competing only on price erodes margin. We define a sharp brand identity, understand your competitors, and build repeatable acquisition systems tailored to your audience.',
    deliverables: [
      'Brand identity, positioning & visual development',
      'Digital, social media & traditional marketing plans',
      'Market research & competitor analysis',
      'Product promotion & launch campaigns',
      'Customer acquisition & growth strategies',
      'Content calendars & measurement frameworks',
    ],
    engagementSteps: [
      'Brand audit, customer research & competitor mapping',
      'Positioning thesis & channel strategy deck',
      'Identity rollout & campaign calendar execution',
      'Monthly review of audience & enquiry trends',
    ],
    faqs: [
      {
        q: 'Can you help launch a brand new business in Sikkim?',
        a: 'Yes. From naming direction and visual identity to launch campaigns and digital presence, we coordinate the full rollout under one team.',
      },
    ],
    featured: true,
    coreBlueprint: true,
  },
  {
    id: 'management',
    index: '04',
    title: 'Management',
    shortTitle: 'Management',
    slug: 'management',
    tagline: 'Structured coordination across brands, campaigns, events, and talent.',
    summary:
      'Social media management, brand management, business project management, campaign management, event management, artist & influencer management, and online reputation management.',
    problemSolved:
      'Great strategies stall when execution is fragmented across disconnected vendors. We act as your accountable operational partner from initial brief through delivery.',
    deliverables: [
      'Social media & content management',
      'Brand & campaign operations management',
      'Business project coordination & quality control',
      'Event management & on-ground supervision',
      'Artist, influencer & talent management',
      'Online reputation monitoring & response coordination',
    ],
    engagementSteps: [
      'Scope definition, milestones & communication cadence',
      'Dedicated project coordination & vendor alignment',
      'Quality assurance & timely execution checkpoints',
      'Post-delivery evaluation & long-term retainer support',
    ],
    faqs: [
      {
        q: 'Can SIKKIM FLUX manage an existing team or third-party vendors?',
        a: 'Yes. We frequently coordinate photographers, venues, designers, creators, and media partners under one clear execution timeline.',
      },
    ],
    coreBlueprint: false,
  },
  {
    id: 'events',
    index: '05',
    title: 'Events & Experiences',
    shortTitle: 'Events',
    slug: 'events',
    tagline: 'Cultural programmes, launches, and corporate events crafted for lasting recall.',
    summary:
      'Event planning, execution, corporate events, cultural programmes, festivals, exhibitions, product launches, sponsorship management, event branding, and media coverage.',
    problemSolved:
      'Poorly coordinated events dilute brand credibility and miss post-event momentum. We unite planning, visual branding, on-ground coverage, and audience engagement.',
    deliverables: [
      'Event planning & on-ground execution scope',
      'Corporate events, festivals & cultural programmes',
      'Product launches, exhibitions & promotional activations',
      'Event branding, stage visuals & collateral',
      'Sponsorship management & audience engagement',
      'Event photography, videography & media coverage',
    ],
    engagementSteps: [
      'Concept development, venue & production scoping',
      'Branding assets, promotion & sponsorship outreach',
      'On-site execution & live media documentation',
      'Highlight reels & post-event recap distribution',
    ],
    faqs: [
      {
        q: 'How are venue and third-party event vendor costs handled?',
        a: 'Venue rentals, staging, hospitality, permits, and third-party production costs are clearly itemized separately from management fees.',
      },
    ],
    coreBlueprint: true,
  },
  {
    id: 'web',
    index: '06',
    title: 'Web Development & Technology',
    shortTitle: 'Web',
    slug: 'web',
    tagline: 'Fast, responsive websites and digital platforms engineered to convert.',
    summary:
      'Website designing, development, e-commerce websites, landing pages, maintenance, SEO, digital platforms, enquiry systems, and technology integration.',
    problemSolved:
      'Slow or outdated websites lose qualified enquiries before a conversation starts. We build modern, mobile-ready platforms with structured lead capture and clean SEO foundations.',
    deliverables: [
      'Custom responsive website design & development',
      'Campaign landing pages & e-commerce storefronts',
      'Enquiry systems, forms & workflow integrations',
      'Search engine optimization (SEO) fundamentals',
      'CMS setup & ongoing maintenance options',
      'Digital platforms & custom business solutions',
    ],
    engagementSteps: [
      'Sitemap, user journey & content approval',
      'Responsive desktop & mobile design prototype',
      'Development, enquiry integration & SEO setup',
      'QA testing, accessibility review & launch handover',
    ],
    faqs: [
      {
        q: 'Will our website work smoothly on mobile networks in Sikkim?',
        a: 'Yes. We prioritize responsive layouts, lightweight assets, clean code, and Core Web Vitals performance targets for slower mobile connections.',
      },
    ],
    coreBlueprint: true,
  },
  {
    id: 'public-relations',
    index: '07',
    title: 'Public Relations (PR)',
    shortTitle: 'PR',
    slug: 'public-relations',
    tagline: 'Clear public communication that strengthens reputation and regional awareness.',
    summary:
      'Media relations, press releases, public and corporate communication, publicity campaigns, reputation management, brand awareness, and community engagement.',
    problemSolved:
      'When your message lacks clarity, the public fills in the gap. We craft disciplined communication narratives and coordinate outreach across community and media channels.',
    deliverables: [
      'Media relations & journalist outreach coordination',
      'Press releases & editorial narrative drafting',
      'Corporate & public communication strategy',
      'Publicity campaigns & launch awareness',
      'Reputation management & community engagement',
    ],
    engagementSteps: [
      'Key message framing & audience mapping',
      'Press kit & communication asset preparation',
      'Outreach coordination & community engagement',
      'Coverage tracking & sentiment review',
    ],
    faqs: [
      {
        q: 'Do you guarantee placements in specific news outlets?',
        a: 'No. In line with ethical PR standards, we do not promise guaranteed third-party media placements; we deliver credible narratives and professional outreach.',
      },
    ],
    coreBlueprint: true,
  },
  {
    id: 'strategy',
    index: '08',
    title: 'Business Strategy & Consulting',
    shortTitle: 'Strategy',
    slug: 'strategy',
    tagline: 'Long-term planning connecting creative effort directly to business growth.',
    summary:
      'Business planning, marketing consultation, business development, market analysis, competitor research, strategic partnerships, and long-term roadmaps.',
    problemSolved:
      'Random marketing tactics without a clear business plan burn energy. We work with founders and institutions to prioritize markets, partnerships, and execution plans.',
    deliverables: [
      'Business planning & growth roadmaps',
      'Marketing consultation & audit sessions',
      'Market analysis & competitor research',
      'Customer acquisition & expansion strategy',
      'Project planning & strategic partnership framing',
    ],
    engagementSteps: [
      'Founder discovery & operational review',
      'Regional market & competitor landscape analysis',
      'Prioritized quarterly action roadmap',
      'Ongoing advisory & execution checkpoints',
    ],
    faqs: [
      {
        q: 'Can we start with a standalone consultation before a full retainer?',
        a: 'Yes. Many partners begin with a focused strategy session or project scope before committing to multi-service execution.',
      },
    ],
    coreBlueprint: false,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We study your business model, audience, regional challenges, and growth targets before proposing a single tactic.',
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'Market and competitor research translated into a custom marketing strategy and structured project execution plan.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'Scriptwriting, photography, video production, brand design, ad creatives, and digital platforms crafted in-house.',
  },
  {
    number: '04',
    title: 'Execute',
    description:
      'Coordinated campaign launches, on-ground event operations, web deployments, and disciplined quality control.',
  },
  {
    number: '05',
    title: 'Grow',
    description:
      'Performance evaluation, clear client communication, and continuous strategy refinement for sustainable growth.',
  },
];

export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    id: 'sikkimova-ecosystem',
    title: 'SIKKIMOVA',
    subtitle: 'All-in-One Tourism & Local Digital Ecosystem',
    category: 'web',
    categoryLabel: 'Web & Digital',
    industry: 'Tourism & Local Economy',
    statusLabel: 'Developing Initiative',
    visualVariant: 'sikkimova',
    yearLabel: 'Flagship Initiative',
    serviceId: 'web',
    brief:
      'SIKKIM FLUX initiated SIKKIMOVA as an emerging unified platform designed to bridge visitors and local residents with verified local services across Sikkim.',
    approach:
      'Designed as a modular, mobile-first digital ecosystem connecting hospitality, mobility, dining, events, and local products without implying government approval or permit integration.',
    deliverables: [
      'Platform architecture & ecosystem strategy',
      'Service directory framework for hotels & homestays',
      'Travel agency, taxi & local experience discovery flow',
      'Community entrepreneurship & event showcase modules',
    ],
    note: 'Active developing initiative by SIKKIM FLUX. Features and partner onboarding roll out progressively as confirmed.',
    featured: true,
  },
  {
    id: 'himalayan-retreat-film',
    title: 'Himalayan Heritage Retreat',
    subtitle: 'Destination Film & Vertical Reels System',
    category: 'media',
    categoryLabel: 'Media & Reels',
    industry: 'Hotels & Homestays',
    statusLabel: 'Showcase Concept',
    visualVariant: 'resort-film',
    yearLabel: 'Production Direction',
    serviceId: 'content',
    brief:
      'A high-contrast cinematic storytelling format crafted for boutique hotels and hillside homestays competing for direct bookings across social platforms.',
    approach:
      'Combines golden-hour architectural stills, atmospheric Reels cut for retention, founder stories, and clean booking-focused visual hooks tailored for Instagram discovery.',
    deliverables: [
      'Hero promotional brand film (16:9 master)',
      'Vertical Instagram Reels storytelling sequence',
      'Architectural & interior hospitality photography',
      'Captioning, color grading & social cutdowns',
    ],
    note: 'Concept highlight demonstrating SIKKIM FLUX production scope. Replace with approved client film stills & verified period metrics upon publication.',
    featured: true,
  },
  {
    id: 'gangtok-culture-night',
    title: 'Gangtok Sound & Culture Night',
    subtitle: 'Festival Branding, Sponsorship & Live Coverage',
    category: 'events',
    categoryLabel: 'Events & Experiences',
    industry: 'Events & Cultural Programmes',
    statusLabel: 'Showcase Concept',
    visualVariant: 'culture-night',
    yearLabel: 'Event Direction',
    serviceId: 'events',
    brief:
      'End-to-end creative direction and operational planning blueprint for regional music nights, cultural festivals, and live brand activations.',
    approach:
      'Unites bold black-and-yellow stage identity, pre-event promotional Reels, sponsorship decks, on-ground crew coordination, and same-week recap cinematography.',
    deliverables: [
      'Stage graphics, posters & event identity kit',
      'Sponsor packaging & promotional rollout plan',
      'Multi-camera event photography & videography',
      'Audience highlight reel & post-event media kit',
    ],
    note: 'Concept highlight illustrating event execution scope. Live venue photos and verified attendance figures to be inserted post-approval.',
  },
  {
    id: 'highland-cafe-launch',
    title: 'Highland Roasters & Café',
    subtitle: 'Brand Identity, Positioning & Launch Funnel',
    category: 'brand',
    categoryLabel: 'Brand & Ads',
    industry: 'Restaurants & Cafés',
    statusLabel: 'Showcase Concept',
    visualVariant: 'cafe-brand',
    yearLabel: 'Branding Direction',
    serviceId: 'marketing',
    brief:
      'Complete launch architecture for modern cafés and culinary ventures seeking distinctive shelf presence and consistent local footfall.',
    approach:
      'Pairs sharp visual identity and menu design with competitor positioning, creator tasting previews, and targeted Meta Ads focused on local awareness.',
    deliverables: [
      'Brand positioning, visual system & packaging direction',
      'Launch calendar & Instagram aesthetic grid',
      'Creator & influencer collaboration plan',
      'Local Meta Ads campaign structure',
    ],
    note: 'Concept highlight demonstrating brand launch structure. Client logos and campaign outcomes published strictly after written permission.',
  },
  {
    id: 'founders-summit-pr',
    title: 'Northeast Founders Dialogue',
    subtitle: 'Corporate Documentary & Public Relations',
    category: 'pr',
    categoryLabel: 'PR & Strategy',
    industry: 'Institutions & Corporate',
    statusLabel: 'Showcase Concept',
    visualVariant: 'founders-summit',
    yearLabel: 'Communication Direction',
    serviceId: 'public-relations',
    brief:
      'Structured communication and documentary storytelling designed for institutions, NGOs, educational campuses, and corporate leadership forums.',
    approach:
      'Focuses on credible narratives, executive interviews, press-ready editorial kits, and respectful community engagement built for lasting institutional trust.',
    deliverables: [
      'Press release drafting & media outreach pack',
      'Corporate documentary & speaker interview cuts',
      'Stakeholder communication roadmap',
      'Reputation & post-event awareness recap',
    ],
    note: 'Concept highlight illustrating institutional PR scope. Does not claim guaranteed media placements.',
  },
  {
    id: 'organic-sikkim-commerce',
    title: 'Origin Goods Digital Store',
    subtitle: 'E-Commerce Platform & Growth Strategy',
    category: 'brand',
    categoryLabel: 'Brand & Ads',
    industry: 'Retail & Local Products',
    statusLabel: 'Showcase Concept',
    visualVariant: 'organic-store',
    yearLabel: 'Digital Growth Direction',
    serviceId: 'advertising',
    brief:
      'Direct-to-consumer digital storefront blueprint enabling Sikkimese artisans and organic producers to sell seamlessly beyond regional borders.',
    approach:
      'Clean mobile-first product architecture integrated with enquiry tracking, search-friendly copy, and disciplined Meta/Google acquisition experiments.',
    deliverables: [
      'Responsive e-commerce UX & product page layout',
      'SEO structure & performance optimization',
      'Paid campaign creative testing matrix',
      'Enquiry & order workflow setup',
    ],
    note: 'Concept highlight representing web + advertising integration. Verified commercial figures added only with client sign-off.',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'stays',
    title: 'Hotels & Homestays',
    description:
      'Helping local properties showcase authentic hospitality and connect directly with incoming travelers and regional guests.',
    intendedConnections: ['Direct discovery profiles', 'Visual storytelling showcase', 'Seasonal promotion support'],
  },
  {
    id: 'mobility',
    title: 'Taxis & Travel Agencies',
    description:
      'Bridging verified tour operators and local transport providers with clear trip information and enquiry channels.',
    intendedConnections: ['Curated route listings', 'Partner enquiry routing', 'Local operator visibility'],
  },
  {
    id: 'dining',
    title: 'Restaurants & Cafés',
    description:
      'Putting Gangtok and regional culinary spots in front of residents and visitors exploring local flavors.',
    intendedConnections: ['Featured dining discovery', 'Launch & menu highlights', 'Event night listings'],
  },
  {
    id: 'products',
    title: 'Local Products',
    description:
      'Creating digital shelf visibility for Sikkimese entrepreneurs, organic goods, crafts, and homegrown brands.',
    intendedConnections: ['Local brand directory', 'Story-driven product showcases', 'Digital economy growth'],
  },
  {
    id: 'events',
    title: 'Events & Tourism Services',
    description:
      'Gathering cultural happenings, festivals, exhibitions, and visitor services inside one clean digital hub.',
    intendedConnections: ['Cultural event calendar', 'Audience discovery feeds', 'Community engagement'],
  },
];

export const BLUEPRINT_SITEMAP = [
  { route: '/', purpose: 'Homepage: Brand story, services, highlights, SIKKIMOVA & enquiry CTA' },
  { route: '/about', purpose: 'Vision, mission, founder Reyazul, core values & approach' },
  { route: '/services', purpose: 'All capabilities with links to individual landing pages' },
  { route: '/services/[slug]', purpose: 'Deliverables, engagement process, FAQs & direct brief' },
  { route: '/work', purpose: 'Filterable portfolio of approved client work & highlights' },
  { route: '/work/[slug]', purpose: 'Verified case study with client permission & outcomes' },
  { route: '/initiatives', purpose: 'SIKKIMOVA ecosystem & future approved initiatives' },
  { route: '/careers', purpose: 'Confirmed open roles or monitored expression of interest' },
  { route: '/contact', purpose: 'Validated project brief form & official contact channels' },
  { route: '/privacy & /terms', purpose: 'Privacy notice, consent rules & website terms' },
];

export const BLUEPRINT_PHASES = [
  {
    week: 'Week 01',
    phase: 'Discovery',
    deliverable: 'Approve sitemap, brand copy, contact details, founder assets & client permissions.',
  },
  {
    week: 'Week 02',
    phase: 'Design',
    deliverable: 'Finalize desktop & mobile layouts, dark visual system, component specs & homepage.',
  },
  {
    week: 'Week 03',
    phase: 'Build',
    deliverable: 'Implement routes, CMS workflow, validated lead endpoint, analytics & technical SEO.',
  },
  {
    week: 'Week 04',
    phase: 'QA & Launch',
    deliverable: 'Verify links, enquiry delivery, accessibility, Core Web Vitals, HTTPS & launch.',
  },
];

export const FOUNDER_CHECKLIST = [
  'Original vector logo & mark files',
  'Official phone number & business email',
  'Approved founder portrait & biography (Reyazul)',
  'Client-permitted project photography & reels',
  'Confirmed service scope & tailored quotation terms',
  'Domain access (sikkimflux.com availability check)',
  'Finalized privacy notice & website terms',
  'Downloadable approved company deck PDF',
];

export const COLOR_TOKENS = [
  {
    name: 'Flux Yellow',
    hex: '#F9DC28',
    role: 'Primary Accent · CTAs & Active Focus',
    textOn: '#101010',
  },
  {
    name: 'Power Black',
    hex: '#101010',
    role: 'Dominant Canvas · 60% Neutral Field',
    textOn: '#FFFFFF',
  },
  {
    name: 'Elevated Carbon',
    hex: '#161616',
    role: 'Structural Surface · Hairline Cards',
    textOn: '#FFFFFF',
  },
  {
    name: 'Pure White',
    hex: '#FFFFFF',
    role: 'Primary Ink · Headlines & Key Copy',
    textOn: '#101010',
  },
];
