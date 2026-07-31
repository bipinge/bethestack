import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Discovery call",
    desc: "A short conversation to understand your environment, current pain points, timelines, and what success looks like. No sales script.",
    output: "Clear problem definition and fit assessment",
  },
  {
    n: "02",
    title: "Environment review",
    desc: "Read-only access or documentation review to map your infrastructure, dependencies, risks, and quick wins before anything is changed.",
    output: "Written findings and risk list",
  },
  {
    n: "03",
    title: "Plan & proposal",
    desc: "A scoped plan with milestones, rollback strategy, maintenance windows, and a fixed or estimated cost — approved before work starts.",
    output: "Signed scope and schedule",
  },
  {
    n: "04",
    title: "Execution",
    desc: "Hands-on delivery with staged changes, validation at every step, and communication before and after each maintenance window.",
    output: "Changes applied and verified",
  },
  {
    n: "05",
    title: "Validation & handover",
    desc: "Performance checks, backup and recovery tests, security verification, and documentation you can actually use.",
    output: "Documentation and handover session",
  },
  {
    n: "06",
    title: "Ongoing support",
    desc: "Optional retainer for monitoring, patching, incident response, and periodic reviews so the environment stays healthy.",
    output: "Monthly reporting and reviews",
  },
];

const Process = () => (
  <SidebarLayout>
    <PageHero
      title="How the work"
      highlight="gets done"
      intro="A predictable, low-risk delivery process. You always know what is happening, when it is happening, and what the rollback plan is."
    />

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="space-y-4">
          {steps.map((s) => (
            <div key={s.n} className="p-6 rounded-lg border border-border bg-card flex gap-5">
              <span className="font-heading text-2xl font-bold text-primary shrink-0">{s.n}</span>
              <div>
                <h2 className="font-heading text-lg font-semibold mb-2">{s.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{s.desc}</p>
                <p className="text-xs uppercase tracking-wide text-primary font-semibold">
                  Output: {s.output}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link to="/contact">
              Book a discovery call <ArrowRight size={16} className="ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default Process;
