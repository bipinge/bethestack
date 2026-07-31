import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Clock, Repeat, Briefcase } from "lucide-react";

const models = [
  {
    icon: Clock,
    name: "Project Engagement",
    price: "Fixed scope quote",
    desc: "Best for migrations, infrastructure builds, hardening projects, and audits with a defined start and finish.",
    includes: [
      "Scoping call and written proposal",
      "Documented plan with milestones",
      "Execution, validation, and handover",
      "30 days of post-delivery support",
    ],
  },
  {
    icon: Repeat,
    name: "Managed Retainer",
    price: "Monthly, from a fixed hour block",
    desc: "Ongoing server and hosting operations for teams that need reliable infrastructure without hiring in-house.",
    includes: [
      "Proactive monitoring and patching",
      "Priority incident response",
      "Backup verification and reporting",
      "Monthly infrastructure review",
    ],
    featured: true,
  },
  {
    icon: Briefcase,
    name: "Advisory & Consulting",
    price: "Hourly or per-review",
    desc: "Senior technical judgement on architecture, cost, compliance readiness, and vendor decisions.",
    includes: [
      "Architecture and capacity review",
      "Security and compliance gap analysis",
      "Cost and right-sizing assessment",
      "Written recommendations",
    ],
  },
];

const faqs = [
  {
    q: "Why are prices not listed publicly?",
    a: "Infrastructure work varies widely in scope. Every quote is based on your environment size, complexity, and response expectations — no generic packages.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "Project work has no commitment beyond the agreed scope. Retainers run monthly and can be adjusted or cancelled with 30 days' notice.",
  },
  {
    q: "How fast do I get a quote?",
    a: "Typically within one business day of the scoping conversation.",
  },
];

const Pricing = () => (
  <SidebarLayout>
    <PageHero
      title="Engagement"
      highlight="models"
      intro="Transparent ways to work together — project-based delivery, ongoing managed operations, or senior advisory. Every engagement is quoted after a short scoping conversation."
    />

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {models.map((m) => (
            <div
              key={m.name}
              className={`p-8 rounded-lg border bg-card flex flex-col ${
                m.featured ? "border-primary shadow-lg" : "border-border"
              }`}
            >
              <m.icon className="text-primary mb-4" size={26} strokeWidth={1.5} />
              <h2 className="font-heading text-lg font-bold mb-1">{m.name}</h2>
              <p className="text-sm font-semibold text-primary mb-4">{m.price}</p>
              <p className="text-sm text-muted-foreground mb-6">{m.desc}</p>
              <ul className="space-y-2 mb-8">
                {m.includes.map((i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} strokeWidth={1.5} />
                    {i}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-auto w-full" variant={m.featured ? "default" : "outline"}>
                <Link to="/contact">Request a quote</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="font-heading text-2xl font-bold mb-8">Pricing questions</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-heading text-base font-semibold mb-1">{f.q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <Button asChild className="mt-10">
          <Link to="/contact">
            Start a conversation <ArrowRight size={16} className="ml-1" />
          </Link>
        </Button>
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default Pricing;
