import { Briefcase, BookOpen, RefreshCw } from "lucide-react";

const models = [
  { icon: Briefcase, title: "Project-based", desc: "Defined scope, clear deliverables, and focused execution for migrations, assessments, or onboarding." },
  { icon: BookOpen, title: "Advisory", desc: "Strategic guidance and architecture review for teams that need experienced infrastructure insight." },
  { icon: RefreshCw, title: "Retainer / Ongoing Support", desc: "Continuous server management, monitoring support, and operational oversight on a recurring basis." },
];

const EngagementModels = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
        Engagement <span className="text-gradient">models</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
        Flexible working arrangements designed for your needs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {models.map((m) => (
          <div
            key={m.title}
            className="p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors text-center"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
              <m.icon className="text-primary" size={22} strokeWidth={1.5} />
            </div>
            <h3 className="font-heading text-base font-semibold text-foreground mb-2">{m.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EngagementModels;
