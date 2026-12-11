/**
 * Blog, FAQ, and SEO API service for QAVYX.
 * Connects to the backend at https://qavixbackend-production-e459554f.up.railway.app/api
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://qavixbackend-production-e459554f.up.railway.app/api';

const DEFAULT_TIMEOUT_MS = 8000;

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  blogs_count?: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  featured_image_alt: string | null;
  reading_time: number;
  views_count: number;
  published_at: string;
  author_name?: string;
  author?: {
    id: number;
    name: string;
    email?: string;
  };
  category?: {
    id: number;
    name: string;
    slug: string;
  };
  tags?: string[];
}

export interface BlogListMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from?: number;
  to?: number;
}

export interface BlogSeo {
  title: string;
  description: string;
  keywords?: string;
  robots?: string;
  canonical?: string;
  openGraph?: {
    site_name?: string;
    title: string;
    description: string;
    image?: string;
    type?: string;
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
  };
  twitter?: {
    card?: string;
    title: string;
    description: string;
    image?: string;
    site?: string;
  };
  schema?: Record<string, unknown>;
  extraMeta?: Array<{ name?: string; property?: string; content: string }>;
}

export interface BlogListResponse {
  success: boolean;
  data: BlogPost[];
  meta: BlogListMeta;
}

export interface BlogDetailResponse {
  success: boolean;
  data: BlogPost;
  related: Pick<BlogPost, 'id' | 'title' | 'slug' | 'excerpt' | 'featured_image'>[];
  seo: BlogSeo;
}

export interface CategoriesResponse {
  success: boolean;
  data: BlogCategory[];
}

export interface PageSeoResponse {
  success: boolean;
  data: BlogSeo & {
    path?: string;
    page_name?: string;
    raw_title?: string;
  };
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface FaqsResponse {
  success: boolean;
  total: number;
  categories: Array<{ category: string; count: number }>;
  data: FaqItem[];
  grouped: Record<string, FaqItem[]>;
  schema?: Record<string, unknown>;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: unknown;
}

export interface ApiTeamMember {
  id: number | string;
  name: string;
  position?: string;
  role?: string;
  email?: string;
  photo?: string;
  photo_url?: string;
  image?: string;
  order?: number;
  is_active?: boolean;
}

export interface TeamApiResponse {
  success: boolean;
  count?: number;
  data: ApiTeamMember[];
}

export interface ApiIndustry {
  id: number;
  name: string;
  slug: string;
  description?: string;
  order?: number;
  is_active?: boolean;
  active_clients_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ApiClient {
  id: number;
  industry_id: number;
  name: string;
  slug: string | null;
  tagline?: string | null;
  logo?: string | null;
  logo_url?: string | null;
  banner_image?: string | null;
  banner_image_url?: string | null;
  website_url?: string | null;
  location?: string | null;
  project_year?: string | null;
  client_type?: string | null;
  description?: string | null;
  about?: string | null;
  challenge?: string | null;
  solution?: string | null;
  services?: string[] | null;
  stat_1_value?: string | null;
  stat_1_label?: string | null;
  stat_2_value?: string | null;
  stat_2_label?: string | null;
  stat_3_value?: string | null;
  stat_3_label?: string | null;
  testimonial_quote?: string | null;
  testimonial_author?: string | null;
  testimonial_position?: string | null;
  testimonial_avatar?: string | null;
  testimonial_avatar_url?: string | null;
  gallery?: string[] | null;
  video_url?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  featured?: boolean;
  order?: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  industry?: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface IndustriesResponse {
  success: boolean;
  count?: number;
  data: ApiIndustry[];
}

export interface ClientsResponse {
  success: boolean;
  count?: number;
  data: ApiClient[];
}

export interface ClientDetailResponse {
  success: boolean;
  data: ApiClient;
}

export function getClientSlug(client: Pick<ApiClient, 'id' | 'name' | 'slug'>): string {
  if (client.slug && client.slug.trim()) {
    return client.slug.trim();
  }
  return (
    (client.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || String(client.id)
  );
}

export const FALLBACK_INDUSTRIES: ApiIndustry[] = [
  {
    id: 1,
    name: 'Fintech & Web3',
    slug: 'fintech-web3',
    description: 'Digital banking, decentralized finance, high-frequency trading & payment infrastructure.',
    order: 1,
    is_active: true,
    active_clients_count: 4,
  },
  {
    id: 2,
    name: 'AI & SaaS Platforms',
    slug: 'ai-saas',
    description: 'Enterprise artificial intelligence, LLM orchestration & cloud productivity software.',
    order: 2,
    is_active: true,
    active_clients_count: 3,
  },
  {
    id: 3,
    name: 'Healthcare & MedTech',
    slug: 'healthcare-medtech',
    description: 'Telehealth ecosystems, clinical diagnostic tools & patient management portals.',
    order: 3,
    is_active: true,
    active_clients_count: 3,
  },
  {
    id: 4,
    name: 'E-Commerce & Retail',
    slug: 'ecommerce-retail',
    description: 'Direct-to-consumer digital storefronts, marketplace integrations & global logistics.',
    order: 4,
    is_active: true,
    active_clients_count: 2,
  },
  {
    id: 5,
    name: 'Enterprise & Cloud Infrastructure',
    slug: 'enterprise-cloud',
    description: 'DevOps automation, microservices architecture & cybersecurity compliance.',
    order: 5,
    is_active: true,
    active_clients_count: 2,
  },
];

export const FALLBACK_CLIENTS: ApiClient[] = [
  {
    id: 9,
    industry_id: 1,
    name: 'Stripe Payments',
    slug: 'stripe-payments',
    tagline: 'Global financial infrastructure and high-throughput checkout architecture',
    logo_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://stripe.com',
    location: 'San Francisco, CA',
    project_year: '2026',
    client_type: 'Enterprise Architecture',
    description: 'Payment processing infrastructure and billing workflows for modern commerce.',
    about:
      'Engineered a resilient microservices bridge and custom telemetry pipeline to optimize global multi-currency checkout routing, reducing transaction failures by 34%.',
    challenge:
      'Legacy payment tunnels suffered from regional latency spikes and cart abandonment on emerging market credit rails.',
    solution:
      'Designed an edge-accelerated routing gateway that intelligently proxies tokenized payments to optimal card networks in sub-120ms.',
    services: [
      'Payment Gateway Architecture',
      'Microservices Optimization',
      'React Edge UI',
      'Cloud DevOps',
    ],
    stat_1_value: '+34%',
    stat_1_label: 'Checkout Conversion Lift',
    stat_2_value: 'sub-120ms',
    stat_2_label: 'Global API Latency',
    stat_3_value: '$800M+',
    stat_3_label: 'Annual Volume Routed',
    testimonial_quote:
      'Qavyx engineered an exceptionally resilient infrastructure that handled our Black Friday spikes without breaking a sweat.',
    testimonial_author: 'Marcus Vance',
    testimonial_position: 'Head of Core Infrastructure',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    meta_title: 'Stripe Payments Case Study | Qavyx High-Scale Engineering',
    meta_description:
      'How Qavyx optimized cross-border transaction latency and checkout conversion rates for leading fintech enterprise.',
    featured: true,
    order: 1,
    is_active: true,
    industry: {
      id: 1,
      name: 'Fintech & Web3',
      slug: 'fintech-web3',
    },
  },
  {
    id: 10,
    industry_id: 1,
    name: 'Revolut Global',
    slug: 'revolut-global',
    tagline: 'Borderless retail and wealth management mobile experience',
    logo_url: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://revolut.com',
    location: 'London, UK',
    project_year: '2026',
    client_type: 'Full-Stack Fintech App',
    description: 'Next-generation borderless financial super app with real-time currency exchange.',
    about:
      'Collaborated with Revolut to revamp the wealth onboarding funnel, providing users with zero-lag portfolio analytics and multi-asset trading interfaces.',
    challenge:
      'Rapid user acquisition led to bottlenecked account verification queues and delayed ledger reconciliation during peak trading hours.',
    solution:
      'Built an event-driven verification worker pool and WebSockets streaming graph for live multi-asset pricing feeds.',
    services: [
      'Fintech UI/UX Design',
      'Fullstack Web App',
      'Realtime WebSockets',
      'Automated Testing',
    ],
    stat_1_value: '4.9★',
    stat_1_label: 'User App Store Rating',
    stat_2_value: '4.2M+',
    stat_2_label: 'Active Daily Traders',
    stat_3_value: '99.99%',
    stat_3_label: 'System Uptime SLA',
    testimonial_quote:
      'The agility and speed at which Qavyx deployed our high-frequency data pipeline was outstanding.',
    testimonial_author: 'Elena Rostova',
    testimonial_position: 'VP of Product Engineering',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    meta_title: 'Revolut Global Case Study | Qavyx High-Scale Engineering',
    meta_description: 'How Qavyx accelerated global currency trading pipelines for Revolut.',
    featured: true,
    order: 2,
    is_active: true,
    industry: {
      id: 1,
      name: 'Fintech & Web3',
      slug: 'fintech-web3',
    },
  },
  {
    id: 11,
    industry_id: 2,
    name: 'Synthetix AI',
    slug: 'synthetix-ai',
    tagline: 'Autonomous code synthesis and workflow agent orchestration',
    logo_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://synthetix.io',
    location: 'Austin, TX',
    project_year: '2026',
    client_type: 'AI Systems Engineering',
    description: 'Generative AI developer platform enabling natural language to production microservices.',
    about:
      'Engineered an end-to-end interactive canvas and WebAssembly playground allowing developers to test autonomous AI agent pipelines in browser.',
    challenge:
      'Complex AST parsing and code validation was causing client-side memory bloat and long compilation delays.',
    solution:
      'Migrated heavy code-generation jobs to a specialized Rust/WASM edge runtime, streaming AST updates incrementally.',
    services: [
      'Generative UI',
      'LLM Agent Pipelines',
      'Next.js Frontend',
      'WASM Acceleration',
    ],
    stat_1_value: '480%',
    stat_1_label: 'Developer Velocity Boost',
    stat_2_value: '18ms',
    stat_2_label: 'Edge Token Streaming',
    stat_3_value: '50K+',
    stat_3_label: 'Active AI Workflows',
    testimonial_quote:
      'Qavyx understood the unique challenges of generative UI and delivered an interface that feels like magic.',
    testimonial_author: 'Dr. Aaron Chen',
    testimonial_position: 'Chief AI Architect',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    meta_title: 'Synthetix AI Case Study | Qavyx High-Scale Engineering',
    meta_description: 'Building autonomous AI orchestration interfaces and edge compilers with Qavyx.',
    featured: true,
    order: 3,
    is_active: true,
    industry: {
      id: 2,
      name: 'AI & SaaS Platforms',
      slug: 'ai-saas',
    },
  },
  {
    id: 12,
    industry_id: 3,
    name: 'BioNova Therapeutics',
    slug: 'bionova-therapeutics',
    tagline: 'Precision genomic sequencing and clinical trial acceleration',
    logo_url: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://bionova-health.com',
    location: 'Boston, MA',
    project_year: '2026',
    client_type: 'Biotech Cloud Platform',
    description: 'Secure HIPAA-compliant genomic data ingestion and multi-site clinical trial portal.',
    about:
      'Architected a zero-trust biomedical research dashboard allowing oncologists to share anonymized patient genomic telemetry securely.',
    challenge:
      'Rigorous healthcare compliance requirements and massive multi-gigabyte genomic variant files stalled cloud collaboration.',
    solution:
      'Designed an encrypted chunked upload pipeline with automated de-identification and instant clinical variant lookup.',
    services: [
      'HIPAA Compliance',
      'Cloud Architecture',
      'React Analytics Dashboard',
      'Security Auditing',
    ],
    stat_1_value: '10x',
    stat_1_label: 'Faster Genomic Ingestion',
    stat_2_value: '100%',
    stat_2_label: 'HIPAA & GDPR Compliant',
    stat_3_value: '120+',
    stat_3_label: 'Clinical Sites Connected',
    testimonial_quote:
      'The precision and security standards Qavyx brought to our clinical software exceeded FDA audit scrutiny.',
    testimonial_author: 'Dr. Rachel Zimmerman',
    testimonial_position: 'Head of Clinical Informatics',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    meta_title: 'BioNova Therapeutics Case Study | Qavyx High-Scale Engineering',
    meta_description: 'Accelerating precision genomic workflows and clinical trials with Qavyx.',
    featured: true,
    order: 4,
    is_active: true,
    industry: {
      id: 3,
      name: 'Healthcare & MedTech',
      slug: 'healthcare-medtech',
    },
  },
  {
    id: 13,
    industry_id: 4,
    name: 'Nordic Goods Co.',
    slug: 'nordic-goods-co',
    tagline: 'Sustainable Scandinavian home and living direct-to-consumer flagship',
    logo_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://nordicgoods.store',
    location: 'Stockholm, Sweden',
    project_year: '2026',
    client_type: 'Headless E-Commerce',
    description: 'Ultra-fast headless Shopify Plus architecture with 3D product previews and localized checkout.',
    about:
      'Built a bespoke headless commerce storefront delivering sub-second page transitions, dynamic localized pricing, and interactive 3D spatial product models.',
    challenge:
      'Heavy monolithic store theme was causing 4.5s load times on mobile, resulting in high drop-offs on high-ticket furniture collections.',
    solution:
      'Re-architected with Next.js edge caching and optimized glTF 3D compression, cutting mobile load time down to 600ms.',
    services: [
      'Headless Shopify Plus',
      'Next.js Commerce',
      '3D WebGL Configurator',
      'Conversion Rate Optimization',
    ],
    stat_1_value: '+82%',
    stat_1_label: 'Mobile Checkout Conversion',
    stat_2_value: '0.6s',
    stat_2_label: 'Average Page Load Time',
    stat_3_value: '22',
    stat_3_label: 'International Currencies',
    testimonial_quote:
      'Our online conversion skyrocketed within weeks of launching the new headless platform with Qavyx.',
    testimonial_author: 'Lars Lindqvist',
    testimonial_position: 'Founder & Managing Director',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    meta_title: 'Nordic Goods Co. Case Study | Qavyx High-Scale Engineering',
    meta_description: 'Sub-second headless e-commerce engineering and conversion optimization with Qavyx.',
    featured: true,
    order: 5,
    is_active: true,
    industry: {
      id: 4,
      name: 'E-Commerce & Retail',
      slug: 'ecommerce-retail',
    },
  },
  {
    id: 14,
    industry_id: 5,
    name: 'TerraCloud Global',
    slug: 'terracloud-global',
    tagline: 'Multi-region Kubernetes management and automated infrastructure governance',
    logo_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&auto=format&fit=crop&q=80',
    banner_image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop&q=80',
    website_url: 'https://terracloud.io',
    location: 'Berlin, Germany',
    project_year: '2026',
    client_type: 'Enterprise Cloud Platform',
    description: 'Infrastructure-as-code orchestration console with automated drift detection and cost governance.',
    about:
      'Constructed an enterprise DevOps orchestration portal that unifies multi-cloud AWS, Azure, and GCP resources into a single pane of glass.',
    challenge:
      'Dispersed engineering squads struggled with compliance blindspots and unexpected cloud expenditure across unmonitored clusters.',
    solution:
      'Developed an automated policy-as-code enforcement gateway with live cost estimation and one-click drift remediation.',
    services: [
      'Kubernetes Orchestration',
      'Cloud Architecture',
      'Terraform Automation',
      'FinOps Dashboard',
    ],
    stat_1_value: '$1.4M',
    stat_1_label: 'Annual Cloud Cost Savings',
    stat_2_value: '100%',
    stat_2_label: 'SOC 2 Type II Certified',
    stat_3_value: '4,500+',
    stat_3_label: 'Managed Cloud Nodes',
    testimonial_quote:
      'TerraCloud has never run smoother. The architectural rigor Qavyx brought was nothing short of world-class.',
    testimonial_author: 'Frederik Weber',
    testimonial_position: 'Chief Information Officer',
    testimonial_avatar_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200',
    meta_title: 'TerraCloud Global Case Study | Qavyx High-Scale Engineering',
    meta_description: 'Multi-region Kubernetes governance and cloud FinOps optimization with Qavyx.',
    featured: true,
    order: 6,
    is_active: true,
    industry: {
      id: 5,
      name: 'Enterprise & Cloud Infrastructure',
      slug: 'enterprise-cloud',
    },
  },
];

export const LOCAL_TEAM_CUTOUTS: Record<string, string> = {
  'zack hill': '/images/team/team_zack.webp',
  'arlton lowry': '/images/team/team_arlton.webp',
  'sarah devine': '/images/team/team_sarah.webp',
  'will carter': '/images/team/team_will.webp',
  'calvin bramlett': '/images/team/team_calvin.webp',
  correne: '/images/team/team_correne.webp',
  john: '/images/team/team_john.webp',
  marcus: '/images/team/team_marcus.webp',
};

/**
 * Resolves the member image:
 * Prefers the transparent cutout portrait matching the reference design.
 * If a custom transparent cutout was uploaded to the backend, it uses that.
 */
export function resolveMemberImage(name: string, photoUrl?: string | null): string {
  const normalized = (name || '').toLowerCase().trim();
  for (const [key, path] of Object.entries(LOCAL_TEAM_CUTOUTS)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return path;
    }
  }

  // If the backend has a custom non-Unsplash uploaded cutout
  if (photoUrl && !photoUrl.includes('images.unsplash.com')) {
    return photoUrl;
  }

  return photoUrl || '/images/team/team_zack.webp';
}

/** Safe fetch helper with timeout and graceful error swallowing */
async function safeFetch<T>(
  url: string,
  options: RequestInit = {},
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...options,
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err: unknown) {
    const error = err as Error;
    // Log softly so Next.js dev overlay does not pop up with full-screen errors
    if (error.name === 'TimeoutError' || error.name === 'AbortError') {
      console.warn(`[API Timeout] Backend request to ${url} timed out after ${timeoutMs}ms.`);
    } else {
      console.warn(`[API Notice] Backend request to ${url} was not completed:`, error.message);
    }
    return null;
  }
}

/**
 * Fetch a paginated list of published blogs with optional search and category filters.
 */
export async function fetchBlogList(options: {
  page?: number;
  per_page?: number;
  search?: string;
  category?: string;
  timeoutMs?: number;
} = {}): Promise<{ blogs: BlogPost[]; meta: BlogListMeta }> {
  const { page = 1, per_page = 9, search, category, timeoutMs } = options;
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(per_page),
    ...(search ? { search } : {}),
    ...(category ? { category } : {}),
  });

  const json = await safeFetch<BlogListResponse>(
    `${API_BASE_URL}/blogs?${params.toString()}`,
    {},
    timeoutMs
  );

  if (json && json.success && Array.isArray(json.data)) {
    return {
      blogs: json.data,
      meta: json.meta || { current_page: 1, last_page: 1, per_page, total: json.data.length },
    };
  }

  return { blogs: [], meta: { current_page: 1, last_page: 1, per_page, total: 0 } };
}

/**
 * Fetch all blog categories for filters.
 */
export async function fetchCategories(timeoutMs?: number): Promise<BlogCategory[]> {
  const json = await safeFetch<CategoriesResponse>(
    `${API_BASE_URL}/categories`,
    {},
    timeoutMs
  );
  if (json && json.success && Array.isArray(json.data)) {
    return json.data;
  }
  return [];
}

/**
 * Fetch a single blog by slug with full content and pre-formatted SEO bundle.
 */
export async function fetchBlogBySlug(
  slug: string,
  timeoutMs?: number
): Promise<BlogDetailResponse | null> {
  const json = await safeFetch<BlogDetailResponse>(
    `${API_BASE_URL}/blogs/${encodeURIComponent(slug)}`,
    {},
    timeoutMs
  );
  if (json && json.success && json.data) {
    return json;
  }
  return null;
}

/**
 * Fetch SEO metadata for any route path (e.g. '/', '/who-we-are', '/services', etc.)
 */
export async function fetchPageSeo(
  pathname: string,
  timeoutMs?: number
): Promise<BlogSeo | null> {
  const json = await safeFetch<PageSeoResponse>(
    `${API_BASE_URL}/seo?path=${encodeURIComponent(pathname)}`,
    {},
    timeoutMs
  );
  if (json && json.success && json.data) {
    return json.data;
  }
  return null;
}

/**
 * Fetch active FAQs, grouped by category, with Google FAQPage JSON-LD schema.
 */
export async function fetchFaqs(options: {
  category?: string;
  search?: string;
  limit?: number;
  timeoutMs?: number;
} = {}): Promise<FaqsResponse | null> {
  const { category, search, limit, timeoutMs } = options;
  const params = new URLSearchParams({
    ...(category ? { category } : {}),
    ...(search ? { search } : {}),
    ...(limit ? { limit: String(limit) } : {}),
  });

  const query = params.toString();
  const url = `${API_BASE_URL}/faqs${query ? `?${query}` : ''}`;

  const json = await safeFetch<FaqsResponse>(url, {}, timeoutMs);
  if (json && json.success && Array.isArray(json.data)) {
    return json;
  }
  return null;
}

/**
 * Submit contact lead inquiry to backend.
 */
export async function submitContact(formData: ContactFormData): Promise<ContactResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
      signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
    });
    const data = await res.json();
    return data;
  } catch {
    return {
      success: false,
      message: 'Failed to connect to contact service. Please try again.',
    };
  }
}

/**
 * Fetch team members from backend (/api/team with fallback to /api/team-members).
 */
export async function fetchTeamMembers(timeoutMs = 8000): Promise<ApiTeamMember[]> {
  const json = await safeFetch<TeamApiResponse>(
    `${API_BASE_URL}/team`,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );
  if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
    return json.data;
  }

  // Fallback to alias if /api/team fails or returns empty
  const aliasJson = await safeFetch<TeamApiResponse>(
    `${API_BASE_URL}/team-members`,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );
  if (aliasJson && aliasJson.success && Array.isArray(aliasJson.data) && aliasJson.data.length > 0) {
    return aliasJson.data;
  }

  return [];
}

/**
 * Fetch industries list from backend (/api/industries) with fallback.
 */
export async function fetchIndustries(timeoutMs = 8000): Promise<ApiIndustry[]> {
  const json = await safeFetch<IndustriesResponse>(
    `${API_BASE_URL}/industries`,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );
  if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
    return json.data
      .filter((item) => item.is_active !== false)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }
  return FALLBACK_INDUSTRIES;
}

/**
 * Fetch clients list from backend (/api/clients) with optional industry filter and fallback.
 */
export async function fetchClients(
  options: {
    industry_id?: number | string;
    industry?: string;
    featured?: boolean;
    timeoutMs?: number;
  } = {}
): Promise<ApiClient[]> {
  const { industry_id, industry, featured, timeoutMs = 8000 } = options;
  const params = new URLSearchParams();
  if (industry_id) params.set('industry_id', String(industry_id));
  if (industry) params.set('industry', industry);
  if (featured !== undefined) params.set('featured', String(featured));

  const query = params.toString();
  const url = `${API_BASE_URL}/clients${query ? `?${query}` : ''}`;

  const json = await safeFetch<ClientsResponse>(
    url,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );

  if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
    const list = json.data.filter((c) => c.is_active !== false);
    if (list.length > 0) {
      return list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
  }

  // Filter fallback clients if options provided
  let filtered = [...FALLBACK_CLIENTS];
  if (industry_id) {
    filtered = filtered.filter((c) => String(c.industry_id) === String(industry_id));
  } else if (industry) {
    filtered = filtered.filter(
      (c) =>
        c.industry?.slug === industry ||
        c.industry?.name?.toLowerCase().includes(industry.toLowerCase())
    );
  }
  if (featured !== undefined) {
    filtered = filtered.filter((c) => Boolean(c.featured) === featured);
  }
  return filtered;
}

/**
 * Fetch single client case study by slug or numeric ID.
 */
export async function fetchClientBySlug(
  slugOrId: string | number,
  timeoutMs = 8000
): Promise<ApiClient | null> {
  const param = String(slugOrId).trim();
  if (!param) return null;

  const json = await safeFetch<ClientDetailResponse>(
    `${API_BASE_URL}/clients/${encodeURIComponent(param)}`,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );

  if (json && json.success && json.data) {
    return json.data;
  }

  // Fallback search across FALLBACK_CLIENTS
  const found = FALLBACK_CLIENTS.find(
    (c) =>
      c.slug === param ||
      String(c.id) === param ||
      getClientSlug(c) === param ||
      c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === param.toLowerCase()
  );

  return found || null;
}

/**
 * Convenience API client object matching the user documentation.
 */
export const api = {
  getFaqs: (category?: string) => fetchFaqs({ category }),
  getBlogs: (page = 1, category = '', search = '') =>
    fetchBlogList({ page, category, search }),
  getBlogBySlug: (slug: string) => fetchBlogBySlug(slug),
  getFeaturedBlogs: () => safeFetch<BlogListResponse>(`${API_BASE_URL}/blogs/featured`),
  getRecentBlogs: () => safeFetch<BlogListResponse>(`${API_BASE_URL}/blogs/recent`),
  getCategories: () => fetchCategories(),
  getPageSeo: (path: string) => fetchPageSeo(path),
  getGlobalSeo: () => safeFetch<{ success: boolean; data: unknown }>(`${API_BASE_URL}/seo-settings`),
  getTeam: (timeoutMs?: number) => fetchTeamMembers(timeoutMs),
  getIndustries: (timeoutMs?: number) => fetchIndustries(timeoutMs),
  getClients: (options?: { industry_id?: number | string; industry?: string; timeoutMs?: number }) =>
    fetchClients(options),
  getClientBySlug: (slugOrId: string | number, timeoutMs?: number) => fetchClientBySlug(slugOrId, timeoutMs),
  submitContact: (formData: ContactFormData) => submitContact(formData),
};
