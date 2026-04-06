export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  clientType: string;
  industry: string;
  relatedServices: string[];
  challenge: string;
  scope: string;
  solution: string;
  outcome: string;
  technologies: string[];
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  status: "draft" | "published";
  isFeatured: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SelectedWork {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  relatedServices: string[];
  stack: string;
  featuredImage: string;
  relatedCaseStudyId: string;
  status: "draft" | "published";
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

const CS_KEY = "bts_case_studies";
const SW_KEY = "bts_selected_work";

const defaultCaseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Infrastructure Optimization for High-Traffic eCommerce Platform",
    slug: "ecommerce-infrastructure-optimization",
    excerpt: "Comprehensive server performance audit and optimization resulting in significantly faster page loads and improved uptime across peak traffic periods.",
    category: "Infrastructure & Operations",
    clientType: "eCommerce",
    industry: "Retail / eCommerce",
    relatedServices: ["Infrastructure Optimization", "Server Management", "Monitoring & Alerting"],
    challenge: "The platform experienced consistent performance degradation during peak traffic periods, with slow page loads affecting conversion rates and customer experience. Legacy server configurations and insufficient caching strategy compounded the issues.",
    scope: "Full infrastructure audit, server performance tuning, caching layer optimization, database query optimization, CDN configuration, and monitoring setup.",
    solution: "Conducted a comprehensive server performance audit identifying key bottlenecks in web server configuration, database queries, and caching strategy. Implemented optimized nginx configuration, introduced Redis caching, tuned MySQL performance, and configured CDN for static assets. Established monitoring and alerting for proactive issue detection.",
    outcome: "Achieved significant improvement in page load times, improved server response times during peak traffic, and established reliable monitoring providing early warning for capacity issues.",
    technologies: ["Nginx", "Redis", "MySQL", "CDN", "Monitoring Stack"],
    featuredImage: "",
    seoTitle: "eCommerce Infrastructure Optimization Case Study",
    seoDescription: "How Beyond the Stack optimized a high-traffic eCommerce platform for better performance and reliability.",
    status: "published",
    isFeatured: true,
    publishedAt: "2025-11-15",
    createdAt: "2025-11-15",
    updatedAt: "2025-11-15",
  },
  {
    id: "2",
    title: "Zero-Downtime Cloud Migration for SaaS Platform",
    slug: "saas-cloud-migration",
    excerpt: "Planned and executed a complex multi-service migration from legacy hosting to cloud infrastructure with zero customer-facing downtime.",
    category: "Migration & Onboarding",
    clientType: "SaaS",
    industry: "Technology / SaaS",
    relatedServices: ["Migration Execution", "Post-Migration Stabilization", "Infrastructure Setup"],
    challenge: "The platform needed to migrate from aging dedicated servers to a modern cloud environment without any customer-facing downtime. Complex service dependencies and data integrity requirements made the migration high-risk.",
    scope: "Pre-migration audit, cloud architecture design, staged migration planning, data synchronization strategy, cutover execution, and post-migration validation.",
    solution: "Designed a parallel cloud environment replicating the production stack. Implemented real-time data synchronization between legacy and cloud environments. Executed a staged migration with DNS-based cutover and automated rollback capability. Validated every service post-migration with comprehensive health checks.",
    outcome: "Completed the migration with zero customer-facing downtime. The new cloud environment provided improved scalability, better performance, and reduced operational overhead.",
    technologies: ["Cloud Infrastructure", "DNS Management", "Data Synchronization", "Load Balancing"],
    featuredImage: "",
    seoTitle: "Zero-Downtime SaaS Cloud Migration Case Study",
    seoDescription: "How Beyond the Stack executed a zero-downtime cloud migration for a SaaS platform.",
    status: "published",
    isFeatured: true,
    publishedAt: "2025-09-20",
    createdAt: "2025-09-20",
    updatedAt: "2025-09-20",
  },
  {
    id: "3",
    title: "PCI DSS Readiness Program for Fintech Startup",
    slug: "pci-dss-readiness-fintech",
    excerpt: "Technical gap analysis, control implementation, and evidence preparation supporting successful PCI DSS readiness assessment.",
    category: "Security & Compliance",
    clientType: "Fintech",
    industry: "Financial Technology",
    relatedServices: ["PCI DSS Readiness", "Security Hardening", "Compliance Gap Analysis"],
    challenge: "A growing fintech startup needed to demonstrate PCI DSS readiness to secure partnerships with payment processors. The existing infrastructure had significant gaps in security controls, access management, and documentation.",
    scope: "Technical gap analysis against PCI DSS requirements, control implementation, security hardening, evidence preparation, and remediation guidance.",
    solution: "Performed a thorough technical gap analysis identifying areas requiring improvement. Implemented network segmentation, access controls, encryption improvements, logging and monitoring enhancements, and vulnerability management processes. Prepared evidence documentation supporting the readiness assessment.",
    outcome: "The company achieved technical readiness for PCI DSS assessment, strengthened its overall security posture, and established sustainable security practices.",
    technologies: ["Firewall Configuration", "Encryption", "SIEM", "Vulnerability Scanning"],
    featuredImage: "",
    seoTitle: "PCI DSS Readiness for Fintech Case Study",
    seoDescription: "How Beyond the Stack prepared a fintech startup for PCI DSS readiness.",
    status: "published",
    isFeatured: true,
    publishedAt: "2025-07-10",
    createdAt: "2025-07-10",
    updatedAt: "2025-07-10",
  },
];

const defaultSelectedWork: SelectedWork[] = [
  {
    id: "4",
    title: "Environment Standardization for Digital Agency",
    slug: "agency-onboarding-standardization",
    summary: "Established consistent operational baselines and documentation across 20+ client environments.",
    category: "Migration & Onboarding",
    relatedServices: ["Onboarding & Standardization"],
    stack: "Linux, Nginx, cPanel",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-08-01",
    createdAt: "2025-08-01",
    updatedAt: "2025-08-01",
  },
  {
    id: "5",
    title: "Security Hardening for Hosting Provider",
    slug: "security-hardening-hosting",
    summary: "Comprehensive hardening, vulnerability remediation, and access control improvements.",
    category: "Security & Compliance",
    relatedServices: ["Security Hardening"],
    stack: "CloudLinux, CSF, ModSecurity",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-06-15",
    createdAt: "2025-06-15",
    updatedAt: "2025-06-15",
  },
  {
    id: "6",
    title: "Production Readiness for Platform Launch",
    slug: "platform-launch-readiness",
    summary: "Pre-launch infrastructure validation, performance testing, and monitoring setup.",
    category: "Platform Delivery",
    relatedServices: ["Production Readiness"],
    stack: "AWS, Docker, Monitoring",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-05-20",
    createdAt: "2025-05-20",
    updatedAt: "2025-05-20",
  },
  {
    id: "7",
    title: "Infrastructure Modernization Advisory",
    slug: "infrastructure-modernization",
    summary: "Architecture review and roadmap for legacy infrastructure modernization.",
    category: "Advisory & Modernization",
    relatedServices: ["Architecture Review"],
    stack: "Multi-cloud, Kubernetes",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-04-10",
    createdAt: "2025-04-10",
    updatedAt: "2025-04-10",
  },
  {
    id: "8",
    title: "Bare Metal Server Fleet Management",
    slug: "bare-metal-management",
    summary: "Proactive management, patching, and optimization of dedicated server environments.",
    category: "Infrastructure & Operations",
    relatedServices: ["Bare Metal Server Management"],
    stack: "Dedicated Servers, IPMI",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-03-05",
    createdAt: "2025-03-05",
    updatedAt: "2025-03-05",
  },
  {
    id: "9",
    title: "NIS2 Technical Readiness Assessment",
    slug: "nis2-readiness",
    summary: "Security control gap analysis and operational maturity improvements aligned with NIS2.",
    category: "Security & Compliance",
    relatedServices: ["NIS2 Readiness"],
    stack: "Security Stack",
    featuredImage: "",
    relatedCaseStudyId: "",
    status: "published",
    publishedAt: "2025-02-18",
    createdAt: "2025-02-18",
    updatedAt: "2025-02-18",
  },
];

function initStore<T>(key: string, defaults: T[]): T[] {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }
  return JSON.parse(stored);
}

export function getCaseStudies(): CaseStudy[] {
  return initStore(CS_KEY, defaultCaseStudies);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return getCaseStudies().filter((cs) => cs.status === "published");
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return getPublishedCaseStudies().filter((cs) => cs.isFeatured);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((cs) => cs.slug === slug);
}

export function saveCaseStudy(cs: CaseStudy): void {
  const all = getCaseStudies();
  const idx = all.findIndex((c) => c.id === cs.id);
  if (idx >= 0) {
    all[idx] = { ...cs, updatedAt: new Date().toISOString().split("T")[0] };
  } else {
    all.push({ ...cs, createdAt: new Date().toISOString().split("T")[0], updatedAt: new Date().toISOString().split("T")[0] });
  }
  localStorage.setItem(CS_KEY, JSON.stringify(all));
}

export function deleteCaseStudy(id: string): void {
  const all = getCaseStudies().filter((c) => c.id !== id);
  localStorage.setItem(CS_KEY, JSON.stringify(all));
}

export function getSelectedWork(): SelectedWork[] {
  return initStore(SW_KEY, defaultSelectedWork);
}

export function getPublishedSelectedWork(): SelectedWork[] {
  return getSelectedWork().filter((sw) => sw.status === "published");
}

export function saveSelectedWork(sw: SelectedWork): void {
  const all = getSelectedWork();
  const idx = all.findIndex((s) => s.id === sw.id);
  if (idx >= 0) {
    all[idx] = { ...sw, updatedAt: new Date().toISOString().split("T")[0] };
  } else {
    all.push({ ...sw, createdAt: new Date().toISOString().split("T")[0], updatedAt: new Date().toISOString().split("T")[0] });
  }
  localStorage.setItem(SW_KEY, JSON.stringify(all));
}

export function deleteSelectedWork(id: string): void {
  const all = getSelectedWork().filter((s) => s.id !== id);
  localStorage.setItem(SW_KEY, JSON.stringify(all));
}

// Auth
const AUTH_KEY = "bts_admin_auth";
const ADMIN_CREDENTIALS = { username: "admin", password: "6Hp8B4V#uu8O" };

export function adminLogin(username: string, password: string): boolean {
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ loggedIn: true, ts: Date.now() }));
    return true;
  }
  return false;
}

export function isAdminLoggedIn(): boolean {
  const stored = localStorage.getItem(AUTH_KEY);
  if (!stored) return false;
  const data = JSON.parse(stored);
  // Session expires after 24h
  return data.loggedIn && Date.now() - data.ts < 86400000;
}

export function adminLogout(): void {
  localStorage.removeItem(AUTH_KEY);
}

export const SERVICE_CATEGORIES = [
  "Infrastructure & Operations",
  "Migration & Onboarding",
  "Security & Compliance",
  "Advisory & Modernization",
  "Platform Delivery",
  "Managed Support & Reliability",
];
