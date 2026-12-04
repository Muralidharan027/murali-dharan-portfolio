export const portfolio = {
  name: 'Murali Dharan',
  portrait: '',
  contactName: 'Muralidharan S',
  city: 'Chennai, India',
  timeZone: 'Asia/Kolkata',
  email: 'muralisundar2004@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muralidharan24',
  phone: '+91 6374274425',
}

export type ProjectId = 'dgard' | 'bridal' | 'mergex' | 'creative' | 'xlt' | 'mic-mac'

export const micMacFocusAreas = [
  'Social media post design for brand and product communication',
  'Product-focused visual content',
  'Website banners and creative assets',
  'Consistent visual presentation across digital platforms',
] as const

export const xltFocusAreas = [
  'Build a strong and consistent brand presence for XLT across digital platforms',
  'Content marketing for product awareness and industry credibility',
  'SEO research and on-page optimisation',
  'Product listings and visibility on IndiaMART',
  'Platform management (LinkedIn, Instagram, Facebook, Pinterest, YouTube)',
  'Drive qualified enquiries for the business',
] as const

interface Project {
  id: ProjectId
  title: string
  shortTitle: string
  category: string
  period?: string
  summary: string
  overview?: string
  contributions: readonly (string | { title: string; description: string })[]
  outcome?: string
  links?: readonly { label: string; href: string }[]
}

export const projects: readonly Project[] = [
  {
    id: 'dgard',
    title: 'DGARD Naturals',
    shortTitle: 'DGARD',
    category: 'AI-assisted advertising & creative video production',
    period: 'Nutrition & Food Brand · December 2025 – February 2026',
    summary: 'Developed AI-assisted advertising creatives for DGARD Naturals, focusing on product storytelling and short-form video advertisements for its nutrition product range.',
    overview: 'The work involved translating product features and marketing objectives into visual concepts, developing storyboards and producing AI-assisted video advertisements.',
    contributions: [
      { title: 'Creative Concept Development', description: 'Developed advertising concepts around individual product features, audience interests and product positioning.' },
      { title: 'Storyboard Development', description: 'Translated creative ideas into structured visual sequences for short-form advertisements.' },
      { title: 'AI Video Production', description: 'Used AI-assisted creative workflows to develop product-focused advertising videos.' },
      { title: 'Visual Storytelling', description: 'Explored ways to communicate product value through visuals rather than relying on narration or dialogue.' },
    ],
    links: [
      { label: 'Turmeric Mix ad', href: 'https://gumlet.tv/watch/6954e2ddd73a53e69e3d1c0e/' },
      { label: 'Milk Mix ad', href: 'https://gumlet.tv/watch/6954e3d515b21a591c250ab6/' },
      { label: 'ABC Mix ad', href: 'https://drive.google.com/file/d/1tH7WWhzQX-l_QV8sBcfiNpJr4Gxgudb6/view?usp=sharing' },
    ],
  },
  {
    id: 'bridal',
    title: 'Bridal Services Client',
    shortTitle: 'Bridal',
    category: 'Social media & digital marketing',
    period: 'Jun 2025 – Sep 2025',
    summary: 'Supported a freelance client’s digital presence through content strategy, social media management, and Meta advertising.',
    contributions: [
      'Social content planning and management',
      'Short-form video and social media content',
      'Ad creative development and Meta campaign management',
    ],
    outcome: '2× growth in Instagram followers. The campaigns also generated inbound inquiries.',
    links: [
      { label: 'Watch the bridal reel', href: 'https://www.instagram.com/reel/DLiACABPiWm/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==' },
    ],
  },
  {
    id: 'mergex',
    title: 'Mergex',
    shortTitle: 'Mergex',
    category: 'Associate Digital Marketer',
    period: 'Aug 2025 – Aug 2026',
    summary: 'Worked closely with the founder across company-wide marketing, branding, and creative initiatives.',
    contributions: [
      'Market and competitor research, service positioning, and growth opportunity research',
      'Brand identity, visual design, course content, and marketing content',
      'Recruitment support and cross-functional operations',
    ],
  },
  {
    id: 'creative',
    title: 'Freelance Design & Video',
    shortTitle: 'Freelance',
    category: 'Creative production support',
    summary: 'Produced marketing content and creative assets for freelance clients, including recurring promotional posters for a hospital.',
    contributions: [
      'Promotional poster design',
      'Video editing and social media content',
      'Brand-aligned creative production',
    ],
  },
  {
    id: 'xlt',
    title: 'XLT Engineers',
    shortTitle: 'XLT',
    category: 'Digital Marketer',
    period: 'Sep 2026 – Nov 2026',
    summary: 'XLT Engineers is a supplier of hydraulic rock breakers and excavator spare parts for the construction and infrastructure industry.',
    contributions: xltFocusAreas,
  },
  {
    id: 'mic-mac',
    title: 'MIC & MAC',
    shortTitle: 'MIC & MAC',
    category: 'Social Media & Website Creative Development',
    period: 'Sep 2026 – Nov 2026',
    summary: 'Supported MIC & MAC’s digital brand presence through social media content creation and visual asset development for its e-commerce website.',
    contributions: micMacFocusAreas,
  },
]

export const expertise = [
  {
    title: 'Social media marketing',
    description: 'Social media planning and management, community engagement, and platform-specific content.',
  },
  {
    title: 'Digital campaigns',
    description: 'Meta advertising support, campaign coordination, ad creative development, and performance-oriented content.',
  },
  {
    title: 'Market & audience research',
    description: 'Market, competitor, audience, brand, and keyword research, including competitive analysis for social media.',
  },
  {
    title: 'Brand & marketing support',
    description: 'Brand positioning and communication, marketing content, promotional campaigns, and creative coordination.',
  },
  {
    title: 'Content & creative production',
    description: 'Short-form video, visual content, social media creatives, visual storytelling, and AI-assisted content and video production.',
  },
]

export const researchProcess = ['Market', 'Competitors', 'Audience', 'Brand', 'Content', 'Opportunity']
