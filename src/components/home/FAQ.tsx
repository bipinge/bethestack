import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What kind of companies do you work with?",
    a: "We work with SaaS companies, eCommerce businesses, hosting-dependent organizations, digital agencies, and growing online businesses that rely on stable, secure, and performant infrastructure. Our clients typically face uptime pressures, migration needs, compliance requirements, or scaling challenges.",
  },
  {
    q: "Do you provide one-time projects or ongoing support?",
    a: "Both. We handle one-time projects like migrations, onboarding, security assessments, and infrastructure reviews. We also provide ongoing server management and advisory retainers for businesses that need consistent, experienced technical oversight.",
  },
  {
    q: "Do you handle migrations with minimal downtime?",
    a: "Yes. Migration planning and execution are core services. We plan transitions carefully, stage workloads, validate environments, and coordinate cutovers to minimize disruption and risk.",
  },
  {
    q: "Do you offer PCI DSS and NIS2 support?",
    a: "We support readiness, remediation, hardening, and technical alignment efforts for both PCI DSS and NIS2. This includes gap analysis, control improvement, evidence-oriented preparation, and practical security hardening. We do not issue formal certifications — our role is to help you prepare technically.",
  },
  {
    q: "Do you provide emergency response?",
    a: "For existing clients, we offer priority incident support. For new inquiries, we assess urgency and scope to determine how quickly we can assist. Critical production issues are treated with the priority they deserve.",
  },
  {
    q: "Can you work alongside an existing internal team or agency?",
    a: "Absolutely. We frequently collaborate with in-house teams, dev agencies, and hosting providers. Our role adapts to complement existing capabilities — whether that means leading infrastructure work, advising, or executing specific improvements.",
  },
];

const FAQ = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-16">
        Frequently asked <span className="text-gradient">questions</span>
      </h2>

      <div className="max-w-2xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-border rounded-lg bg-background px-6 data-[state=open]:border-primary/20"
            >
              <AccordionTrigger className="text-sm font-medium text-foreground hover:text-primary py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQ;
