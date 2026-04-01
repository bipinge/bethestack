import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Server, ArrowRightLeft, UserPlus, ShieldCheck, CreditCard, Scale,
  Settings, Lightbulb, ArrowRight, CheckCircle,
} from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Infrastructure Optimization",
    intro: "Maximize the performance and reliability of your existing server and hosting environment.",
    problems: ["Slow page loads and high TTFB", "Resource bottlenecks and capacity issues", "Inefficient configurations", "Lack of monitoring and visibility"],
    includes: ["Server performance audit and tuning", "Stack optimization (web server, database, caching)", "Resource right-sizing and capacity planning", "Monitoring and alerting setup"],
    ideal: "Businesses experiencing performance issues, outgrowing their current setup, or wanting to proactively improve reliability.",
  },
  {
    icon: ArrowRightLeft,
    title: "Migration Planning & Execution",
    intro: "Move platforms, providers, or environments with confidence and minimal disruption.",
    problems: ["Fear of downtime during migration", "Complex multi-service dependencies", "Data integrity risks", "Unclear rollback strategy"],
    includes: ["Migration assessment and risk analysis", "Staged migration planning", "Environment preparation and testing", "Coordinated cutover and validation"],
    ideal: "Companies changing hosting providers, moving to cloud, consolidating infrastructure, or upgrading platforms.",
  },
  {
    icon: UserPlus,
    title: "New Environment Onboarding",
    intro: "Start every new environment or client engagement on a solid, secure, and documented foundation.",
    problems: ["Inconsistent setup standards", "Security gaps in new deployments", "Missing documentation", "Unclear ownership and access controls"],
    includes: ["Architecture review and baseline setup", "Access control and security hardening", "Documentation and runbooks", "Monitoring and backup configuration"],
    ideal: "Agencies onboarding new clients, businesses spinning up new environments, or teams standardizing their operational baseline.",
  },
  {
    icon: ShieldCheck,
    title: "Security Scanning & Hardening",
    intro: "Identify and address security weaknesses before they become incidents.",
    problems: ["Unknown vulnerabilities in production", "Outdated software and configurations", "Weak access controls", "No security baseline or review process"],
    includes: ["Vulnerability scanning and assessment", "Configuration hardening", "Access control review", "Security baseline documentation and recommendations"],
    ideal: "Businesses that handle sensitive data, face regulatory requirements, or want to proactively reduce their attack surface.",
  },
  {
    icon: CreditCard,
    title: "PCI DSS Readiness Support",
    intro: "Prepare your systems and controls for PCI DSS requirements with practical technical remediation.",
    problems: ["Unclear PCI scope and requirements", "Technical gaps in current controls", "Lack of evidence and documentation", "Remediation backlog"],
    includes: ["Technical gap analysis", "Control implementation and hardening", "Evidence preparation support", "Remediation guidance and prioritization"],
    ideal: "eCommerce businesses, payment processors, or any organization that handles cardholder data and needs to demonstrate PCI readiness.",
    note: "Beyond the Stack supports technical readiness and remediation. We do not issue formal PCI DSS certifications.",
  },
  {
    icon: Scale,
    title: "NIS2 Readiness Support",
    intro: "Align your infrastructure and operations with NIS2 expectations through practical security improvements.",
    problems: ["Unclear NIS2 applicability and obligations", "Gaps in incident response and reporting", "Insufficient security controls", "Lack of operational maturity documentation"],
    includes: ["Technical readiness assessment", "Security control gap analysis", "Incident response planning support", "Operational maturity improvements"],
    ideal: "Essential and important entities under NIS2, businesses in EU-regulated sectors, or organizations proactively improving their security posture.",
    note: "Beyond the Stack supports technical alignment and readiness. We do not provide legal certification services.",
  },
  {
    icon: Settings,
    title: "Ongoing Server Management",
    intro: "Reliable, experienced operational support for your server and hosting infrastructure.",
    problems: ["No dedicated infrastructure team", "Reactive-only incident handling", "Missed updates and patch cycles", "Growing technical debt"],
    includes: ["Proactive server monitoring and maintenance", "Security patching and updates", "Performance optimization", "Incident response and escalation support"],
    ideal: "Businesses that need experienced server management without the cost of a full-time hire, or teams that want to offload infrastructure operations.",
  },
  {
    icon: Lightbulb,
    title: "Digital Transformation & AI-Enabled Advisory",
    intro: "Practical modernization guidance with selective AI-enabled improvements where they add real value.",
    problems: ["Legacy infrastructure holding back growth", "Manual processes that could be automated", "Unclear modernization priorities", "AI hype without practical application"],
    includes: ["Infrastructure modernization assessment", "Workflow and process optimization", "AI-assisted operational improvements", "Technology roadmap and advisory"],
    ideal: "Businesses ready to modernize their operations, automate where practical, and explore AI-enabled workflows without chasing hype.",
    note: "AI services are practical and secondary — focused on operational improvement, not positioned as a primary offering.",
  },
];

const Services = () => (
  <>
    <Navbar />
    <main>
      <section className="pt-32 pb-16 grid-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto px-4 md:px-6">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Senior infrastructure expertise across optimization, migration, security, compliance readiness, and ongoing operations.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 space-y-20">
          {services.map((s, i) => (
            <div key={s.title} id={s.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-24">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <s.icon className="text-primary" size={20} strokeWidth={1.5} />
                    </div>
                    <h2 className="font-heading text-xl font-bold text-foreground">{s.title}</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">{s.intro}</p>
                  {s.note && (
                    <p className="text-xs text-muted-foreground/70 italic border-l-2 border-primary/20 pl-3">{s.note}</p>
                  )}
                </div>

                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-lg border border-border bg-card">
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Problems solved</h3>
                    <ul className="space-y-2">
                      {s.problems.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="text-primary/60 mt-0.5 shrink-0" size={14} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 rounded-lg border border-border bg-card">
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">What's included</h3>
                    <ul className="space-y-2">
                      {s.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="text-primary/60 mt-0.5 shrink-0" size={14} />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 rounded-lg border border-border bg-card">
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">Ideal for</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.ideal}</p>
                    <div className="mt-4">
                      <Button variant="hero" size="sm" asChild>
                        <Link to="/contact">Get Started <ArrowRight className="ml-1" size={14} /></Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              {i < services.length - 1 && <hr className="mt-20 border-border" />}
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Not sure which service fits?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Tell us what you're dealing with and we'll recommend the right approach.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">Book a Consultation <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Services;
