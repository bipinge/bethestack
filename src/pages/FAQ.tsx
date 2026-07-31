import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const groups = [
  {
    group: "Working together",
    items: [
      {
        q: "What kind of businesses do you work with?",
        a: "SaaS platforms, eCommerce operations, hosting providers, agencies, and growing digital businesses that depend on stable infrastructure but do not have a full in-house operations team.",
      },
      {
        q: "Do you replace our internal team?",
        a: "No. Most engagements complement an existing team by adding senior infrastructure expertise where it is missing — migrations, hardening, tuning, or 24/7 coverage gaps.",
      },
      {
        q: "How do we start?",
        a: "A short discovery call, then an environment review. Nothing is changed until a scoped plan is approved.",
      },
    ],
  },
  {
    group: "Technical scope",
    items: [
      {
        q: "Which platforms do you support?",
        a: "Linux (RHEL, AlmaLinux, Ubuntu, Debian) and Windows Server, cPanel/WHM, Plesk, DirectAdmin, CyberPanel, Nginx, Apache, LiteSpeed, MySQL/MariaDB, PostgreSQL, MSSQL, Redis, Varnish, Postfix/Dovecot, and major cloud and bare-metal providers.",
      },
      {
        q: "Can you migrate us with no downtime?",
        a: "Most migrations are executed with only a short, planned cutover window. DNS pre-staging, data sync, and rollback plans keep disruption to a minimum, and the expected window is agreed in advance.",
      },
      {
        q: "Do you handle emergencies on existing servers you did not build?",
        a: "Yes. Emergency stabilisation work starts with a rapid assessment, containment, and then a remediation plan.",
      },
    ],
  },
  {
    group: "Security & compliance",
    items: [
      {
        q: "Do you provide PCI DSS or NIS2 certification?",
        a: "No. Certification is issued by qualified auditors and assessors. The work here is readiness support: gap analysis, hardening, evidence preparation, and remediation of technical findings.",
      },
      {
        q: "How is access to our systems handled?",
        a: "Access is least-privilege, time-scoped, key-based where possible, and revoked at the end of the engagement. Credentials are never stored in plain text or shared over unencrypted channels.",
      },
      {
        q: "Will you sign an NDA or DPA?",
        a: "Yes. NDAs and data processing agreements can be signed before any environment access is granted.",
      },
    ],
  },
  {
    group: "Support & response",
    items: [
      {
        q: "What are your response times?",
        a: "Response targets depend on the agreed plan. See the service level page for the current target windows by severity.",
      },
      {
        q: "How do we report an issue?",
        a: "Email or WhatsApp for standard requests, and the emergency contact channel agreed in your plan for critical incidents.",
      },
      {
        q: "Do you provide reporting?",
        a: "Retainer clients receive monthly reporting covering incidents, patching, backup verification, and recommendations.",
      },
    ],
  },
];

const FAQ = () => (
  <SidebarLayout>
    <PageHero
      title="Frequently asked"
      highlight="questions"
      intro="Straight answers about scope, platforms, security practices, and how engagements run. If something is missing, just ask."
    />

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-12">
        {groups.map((g) => (
          <div key={g.group}>
            <h2 className="font-heading text-xl font-bold mb-4">{g.group}</h2>
            <Accordion type="single" collapsible className="w-full">
              {g.items.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left font-semibold">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}

        <div className="pt-4">
          <Button asChild>
            <Link to="/contact">Ask a question</Link>
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default FAQ;
