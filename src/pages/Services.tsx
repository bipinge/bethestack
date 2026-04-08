import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Server, ArrowRightLeft, ShieldCheck, Lightbulb, Rocket, Headset,
  ArrowRight, CheckCircle,
} from "lucide-react";

const sections = [
  {
    id: "infrastructure-operations",
    icon: Server,
    title: "Infrastructure & Operations",
    intro: "Build, manage, and optimize server and hosting environments with senior-level operational expertise and hands-on technical execution.",
    ideal: "SaaS platforms, eCommerce operations, hosting-dependent businesses, and growing digital companies that need reliable infrastructure without building a full internal team.",
    services: [
      { name: "Infrastructure Setup", desc: "Design and deploy production-ready infrastructure tailored to workload requirements." },
      { name: "Cloud Cluster Setup", desc: "Configure and harden cloud environments with proper networking, storage, and compute." },
      { name: "Bare Metal Server Management", desc: "Full lifecycle management of dedicated hardware environments." },
      { name: "Server Management", desc: "Proactive monitoring, patching, updates, and operational oversight." },
      { name: "Control Panel Installation & Optimization", desc: "Deploy, configure, and optimize hosting control panels for operational efficiency." },
      { name: "Backup & Recovery Management", desc: "Implement and validate backup strategies with tested recovery procedures." },
      { name: "Infrastructure Optimization", desc: "Performance tuning, capacity planning, and resource right-sizing." },
      { name: "Web Server Management", desc: "Deploy, tune, and troubleshoot Nginx, Apache, LiteSpeed, and IIS for reliable application delivery." },
      { name: "CMS Infrastructure Management", desc: "Manage server environments for WordPress, Joomla, Drupal, and custom CMS platforms with performance tuning, updates, security hardening, and operational oversight." },
      { name: "Monitoring & Alerting", desc: "Implement infrastructure monitoring, service checks, and log visibility for proactive issue detection and response." },
      { name: "Database Management & MySQL Tuning", desc: "Manage MySQL, MariaDB, PostgreSQL, and MSSQL environments, including tuning, recovery, and cluster support." },
      { name: "High Availability & Load Balancing", desc: "Design resilient environments with HA clustering, traffic distribution, and failover-ready service architecture." },
      { name: "DNS & Domain Management", desc: "Handle DNS records, routing, propagation, and domain administration to keep services reachable and stable." },
      { name: "Mail Server Management", desc: "Configure and maintain Postfix, Dovecot, SmarterMail, and MailEnable environments for dependable email operations." },
      { name: "Cache & Acceleration Services", desc: "Improve response times with Redis, Varnish, and application-level caching across hosting stacks." },
      { name: "Disk & Storage Management", desc: "Monitor utilization, manage cleanup, and support RAID-backed storage for operational stability and capacity control." },
    ],
    details: ["Capacity Planning", "High Availability Design", "Monitoring & Alerting", "Patch & Maintenance Strategy", "Environment Review"],
    outcomes: "Faster systems, reduced operational risk, predictable infrastructure costs, and environments built for long-term reliability.",
  },
  {
    id: "migration-onboarding",
    icon: ArrowRightLeft,
    title: "Migration & Onboarding",
    intro: "Move platforms and onboard new environments with minimal disruption, structured planning, and validated handover.",
    ideal: "Companies changing hosting providers, consolidating infrastructure, upgrading platforms, or agencies onboarding new client environments.",
    services: [
      { name: "Migration Execution", desc: "Coordinated platform moves with staged cutover and validation." },
      { name: "New Environment Onboarding", desc: "Standardized setup, architecture review, and security baseline for new environments." },
      { name: "Onboarding & Standardization", desc: "Consistent operational baselines, documentation, and access controls." },
      { name: "Post-Migration Stabilization", desc: "Environment validation, performance verification, and ongoing support after transitions." },
    ],
    details: ["Pre-Migration Audit", "Rollback Planning", "Environment Validation", "Documentation & Handover"],
    outcomes: "Smooth transitions, minimal downtime, documented environments, and stable operations from day one.",
  },
  {
    id: "security-compliance",
    icon: ShieldCheck,
    title: "Security & Compliance",
    intro: "Strengthen security posture and prepare for compliance requirements with practical, evidence-oriented technical work.",
    ideal: "Regulated businesses, eCommerce platforms handling payment data, security-conscious organizations, and companies facing PCI DSS or NIS2 obligations.",
    services: [
      { name: "Security Hardening", desc: "Reduce attack surface through configuration hardening and access control improvements." },
      { name: "Security Scanning", desc: "Vulnerability assessment and exposure identification across infrastructure." },
      { name: "PCI DSS Readiness", desc: "Technical gap analysis, control implementation, and evidence-oriented preparation for PCI requirements." },
      { name: "NIS2 Readiness", desc: "Security improvement and operational maturity alignment with NIS2 expectations." },
      { name: "Compliance Gap Analysis", desc: "Identify technical gaps against compliance frameworks and prioritize remediation." },
      { name: "Remediation Guidance", desc: "Practical remediation planning and implementation support for identified weaknesses." },
    ],
    details: ["Vulnerability Review", "Access Control Review", "Backup Integrity Review", "Baseline Hardening", "Exposure Reduction", "Security Configuration Review", "Logging & Visibility Improvements", "Evidence-Oriented Preparation"],
    outcomes: "Stronger security controls, reduced risk exposure, and practical readiness for compliance requirements.",
    note: "Beyond the Stack supports technical readiness, remediation, hardening, and alignment efforts. We do not issue formal certifications or provide legal compliance guarantees.",
  },
  {
    id: "advisory-modernization",
    icon: Lightbulb,
    title: "Advisory & Modernization",
    intro: "Strategic technical guidance for infrastructure modernization, operational maturity improvement, and selected AI-enabled operational enhancements.",
    ideal: "Businesses ready to modernize infrastructure, improve operational practices, reduce technical debt, or explore practical AI-enabled workflows.",
    services: [
      { name: "Technical Advisory", desc: "Senior-level guidance on infrastructure decisions, architecture, and operations." },
      { name: "Architecture Review", desc: "Evaluate current infrastructure design for resilience, scalability, and cost-efficiency." },
      { name: "Digital Transformation Advisory", desc: "Practical modernization guidance across infrastructure, operations, and workflows." },
      { name: "AI-Enabled Operations Advisory", desc: "Identify practical opportunities for AI-assisted operational improvements." },
    ],
    details: ["Hosting Strategy", "Cost/Performance Review", "Infrastructure Roadmapping", "Operational Maturity Review", "Risk Reduction Planning", "Platform Modernization", "Reliability Improvement Planning"],
    outcomes: "Clearer technical direction, reduced complexity, and infrastructure aligned with business growth.",
  },
  {
    id: "platform-delivery",
    icon: Rocket,
    title: "Platform Delivery",
    intro: "Structured deployment, launch readiness, and stable production operations for digital platforms and web applications.",
    ideal: "Businesses launching new platforms, agencies needing reliable deployment infrastructure, and teams that need production-grade hosting with professional oversight.",
    services: [
      { name: "Website Deployment", desc: "Professional deployment with proper staging, testing, and production release processes." },
      { name: "Hosting Setup", desc: "Server and hosting configuration optimized for the platform's requirements." },
      { name: "Production Readiness", desc: "Pre-launch validation covering performance, security, monitoring, and backup." },
      { name: "Ongoing Infrastructure Support", desc: "Continuous operational support, monitoring, and maintenance for production environments." },
    ],
    details: ["Staging Environment Setup", "SSL & DNS Configuration", "Performance Baseline", "Launch Checklist", "Post-Launch Monitoring"],
    outcomes: "Reliable launches, stable production environments, and ongoing operational confidence.",
  },
  {
    id: "managed-support",
    icon: Headset,
    title: "Managed Support & Reliability",
    intro: "Maintain service continuity with practical operational support, troubleshooting, and reliability-focused assistance for production environments.",
    ideal: "Businesses requiring ongoing technical support, incident response coordination, or proactive infrastructure monitoring without building an internal operations team.",
    services: [
      { name: "Troubleshooting & Issue Resolution", desc: "Rapid identification and resolution of server, hosting, and infrastructure issues." },
      { name: "Incident Response Coordination", desc: "Structured response to service disruptions with clear communication and resolution." },
      { name: "Service Health Monitoring", desc: "Proactive monitoring of critical services with alerting and escalation." },
      { name: "Maintenance & Patch Support", desc: "Scheduled maintenance, updates, and security patching for production environments." },
      { name: "Operational Continuity Support", desc: "Ongoing operational oversight ensuring stable, reliable service delivery." },
    ],
    details: ["Escalation Procedures", "Monitoring Stack Setup", "Runbook Development", "SLA Management", "Status Page Setup"],
    outcomes: "Reduced downtime, faster incident resolution, proactive issue prevention, and confidence in operational reliability.",
  },
];

const Services = () => (
  <SidebarLayout>
    <section className="pt-20 pb-16 grid-pattern relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      <div className="container relative mx-auto px-4 md:px-6">
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
          Our <span className="text-gradient">Services</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Senior infrastructure expertise across operations, migration, security, compliance readiness, advisory, and platform delivery.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 space-y-24">
        {sections.map((s, i) => (
          <div key={s.id} id={s.id} className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <s.icon className="text-primary" size={22} strokeWidth={1.5} />
              </div>
              <h2 className="font-heading text-2xl font-bold text-foreground">{s.title}</h2>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">{s.intro}</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">Services</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {s.services.map((svc) => (
                    <div key={svc.name} className="p-4 rounded-lg border border-border bg-card">
                      <h4 className="text-sm font-semibold text-foreground mb-1">{svc.name}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{svc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-lg border border-border bg-card">
                  <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Ideal for</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.ideal}</p>
                </div>
                <div className="p-5 rounded-lg border border-border bg-card">
                  <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Outcomes</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.outcomes}</p>
                </div>
                {"note" in s && s.note && (
                  <p className="text-xs text-muted-foreground/70 italic border-l-2 border-primary/20 pl-3">{s.note}</p>
                )}
                <Button variant="hero" size="sm" asChild>
                  <Link to="/contact">Get Started <ArrowRight className="ml-1" size={14} /></Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {s.details.map((d) => (
                <span key={d} className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">{d}</span>
              ))}
            </div>

            {i < sections.length - 1 && <hr className="mt-16 border-border" />}
          </div>
        ))}
      </div>
    </section>

    {/* Dedicated Service Pages */}
    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Explore Dedicated Service Pages</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">Deep-dive into specific operational areas with detailed scope, platform coverage, and engagement information.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Linux Server Management", to: "/linux-server-management", desc: "Provisioning, hardening, patching, monitoring, and operational support for Linux environments." },
            { label: "Hosting Control Panel Management", to: "/hosting-control-panel-management", desc: "cPanel, Plesk, DirectAdmin deployment, optimization, and lifecycle management." },
            { label: "WordPress & CMS Infrastructure", to: "/cms-infrastructure-management", desc: "Server-side management for WordPress, Joomla, Drupal, and custom CMS platforms." },
            { label: "Backup & Disaster Recovery", to: "/backup-disaster-recovery-management", desc: "Backup strategy, recovery validation, and disaster recovery planning." },
            { label: "Server Migration & Onboarding", to: "/server-migration-onboarding", desc: "Managed migrations with planning, cutover support, and post-move stabilization." },
          ].map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group p-5 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-surface-hover transition-all duration-300"
            >
              <h3 className="font-heading text-sm font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">{page.label}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{page.desc}</p>
              <span className="inline-flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                View details <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-heading text-3xl font-bold mb-4">Not sure which service fits?</h2>
        <p className="text-muted-foreground max-w-lg mx-auto mb-8">
          Tell us what you're dealing with and we'll recommend the right approach.
        </p>
        <Button variant="hero" size="lg" asChild>
          <Link to="/contact">Book a Consultation <ArrowRight className="ml-1" size={18} /></Link>
        </Button>
      </div>
    </section>
    <Footer />
  </SidebarLayout>
);

export default Services;
