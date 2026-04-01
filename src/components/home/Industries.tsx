import { Cloud, ShoppingCart, Globe, Palette, TrendingUp, Lock } from "lucide-react";

const industries = [
  { icon: Cloud, title: "SaaS platforms" },
  { icon: ShoppingCart, title: "eCommerce operations" },
  { icon: Globe, title: "Hosting-dependent businesses" },
  { icon: Palette, title: "Digital agencies" },
  { icon: TrendingUp, title: "Growing online businesses" },
  { icon: Lock, title: "Security-conscious organizations" },
];

const Industries = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
        Built for businesses where <span className="text-gradient">infrastructure matters</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
        We work with teams that take uptime, security, and performance seriously.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {industries.map((ind) => (
          <div
            key={ind.title}
            className="flex flex-col items-center text-center p-6 rounded-lg border border-border bg-background hover:border-primary/20 transition-colors"
          >
            <ind.icon className="text-primary mb-3" size={28} strokeWidth={1.5} />
            <span className="text-sm text-foreground/90 font-medium">{ind.title}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Industries;
