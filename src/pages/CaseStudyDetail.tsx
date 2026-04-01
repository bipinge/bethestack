import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Calendar, Building2, Tag } from "lucide-react";

// Placeholder detail data — will be replaced by database queries
const caseStudyData: Record<string, {
  title: string;
  category: string;
  clientType: string;
  industry: string;
  challenge: string;
  scope: string;
  solution: string;
  outcome: string;
  technologies: string[];
  relatedServices: string[];
  publishedAt: string;
}> = {
  "ecommerce-infrastructure-optimization": {
    title: "Infrastructure Optimization for High-Traffic eCommerce Platform",
    category: "Infrastructure & Operations",
    clientType: "eCommerce",
    industry: "Retail / eCommerce",
    challenge: "The platform experienced consistent performance degradation during peak traffic periods, with slow page loads affecting conversion rates and customer experience. Legacy server configurations and insufficient caching strategy compounded the issues.",
    scope: "Full infrastructure audit, server performance tuning, caching layer optimization, database query optimization, CDN configuration, and monitoring setup.",
    solution: "Conducted a comprehensive server performance audit identifying key bottlenecks in web server configuration, database queries, and caching strategy. Implemented optimized nginx configuration, introduced Redis caching, tuned MySQL performance, and configured CDN for static assets. Established monitoring and alerting for proactive issue detection.",
    outcome: "Achieved significant improvement in page load times, improved server response times during peak traffic, and established reliable monitoring providing early warning for capacity issues.",
    technologies: ["Nginx", "Redis", "MySQL", "CDN", "Monitoring Stack"],
    relatedServices: ["Infrastructure Optimization", "Server Management", "Monitoring & Alerting"],
    publishedAt: "2025-11-15",
  },
  "saas-cloud-migration": {
    title: "Zero-Downtime Cloud Migration for SaaS Platform",
    category: "Migration & Onboarding",
    clientType: "SaaS",
    industry: "Technology / SaaS",
    challenge: "The platform needed to migrate from aging dedicated servers to a modern cloud environment without any customer-facing downtime. Complex service dependencies and data integrity requirements made the migration high-risk.",
    scope: "Pre-migration audit, cloud architecture design, staged migration planning, data synchronization strategy, cutover execution, and post-migration validation.",
    solution: "Designed a parallel cloud environment replicating the production stack. Implemented real-time data synchronization between legacy and cloud environments. Executed a staged migration with DNS-based cutover and automated rollback capability. Validated every service post-migration with comprehensive health checks.",
    outcome: "Completed the migration with zero customer-facing downtime. The new cloud environment provided improved scalability, better performance, and reduced operational overhead.",
    technologies: ["Cloud Infrastructure", "DNS Management", "Data Synchronization", "Load Balancing"],
    relatedServices: ["Migration Execution", "Post-Migration Stabilization", "Infrastructure Setup"],
    publishedAt: "2025-09-20",
  },
  "pci-dss-readiness-fintech": {
    title: "PCI DSS Readiness Program for Fintech Startup",
    category: "Security & Compliance",
    clientType: "Fintech",
    industry: "Financial Technology",
    challenge: "A growing fintech startup needed to demonstrate PCI DSS readiness to secure partnerships with payment processors. The existing infrastructure had significant gaps in security controls, access management, and documentation.",
    scope: "Technical gap analysis against PCI DSS requirements, control implementation, security hardening, evidence preparation, and remediation guidance.",
    solution: "Performed a thorough technical gap analysis identifying areas requiring improvement. Implemented network segmentation, access controls, encryption improvements, logging and monitoring enhancements, and vulnerability management processes. Prepared evidence documentation supporting the readiness assessment.",
    outcome: "The company achieved technical readiness for PCI DSS assessment, strengthened its overall security posture, and established sustainable security practices.",
    technologies: ["Firewall Configuration", "Encryption", "SIEM", "Vulnerability Scanning"],
    relatedServices: ["PCI DSS Readiness", "Security Hardening", "Compliance Gap Analysis"],
    publishedAt: "2025-07-10",
  },
};

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudyData[slug] : null;

  if (!study) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="font-heading text-3xl font-bold mb-4">Case study not found</h1>
            <p className="text-muted-foreground mb-8">This case study may not exist or has been removed.</p>
            <Button variant="hero-outline" asChild>
              <Link to="/case-studies"><ArrowLeft className="mr-1" size={16} /> Back to Case Studies</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-12 grid-pattern relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
          <div className="container relative mx-auto px-4 md:px-6 max-w-4xl">
            <Link to="/case-studies" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft size={14} /> Back to Case Studies
            </Link>
            <span className="text-xs text-primary font-semibold tracking-wider uppercase block mb-3">{study.category}</span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-6">{study.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Building2 size={14} /> {study.clientType} — {study.industry}</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {new Date(study.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })}</span>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="space-y-12">
              <div>
                <h2 className="font-heading text-xl font-bold mb-3 text-foreground">Challenge</h2>
                <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold mb-3 text-foreground">Scope</h2>
                <p className="text-muted-foreground leading-relaxed">{study.scope}</p>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold mb-3 text-foreground">What Was Done</h2>
                <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold mb-3 text-foreground">Outcome</h2>
                <p className="text-muted-foreground leading-relaxed">{study.outcome}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-lg border border-border bg-card">
                  <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((t) => (
                      <span key={t} className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="p-5 rounded-lg border border-border bg-card">
                  <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Related Services</h3>
                  <div className="flex flex-wrap gap-2">
                    {study.relatedServices.map((s) => (
                      <span key={s} className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full flex items-center gap-1">
                        <Tag size={10} /> {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-border text-center">
              <h3 className="font-heading text-2xl font-bold mb-3">Have a similar challenge?</h3>
              <p className="text-muted-foreground mb-6">Let's discuss how Beyond the Stack can help.</p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Book a Consultation <ArrowRight className="ml-1" size={18} /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CaseStudyDetail;
