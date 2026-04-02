import { useState } from "react";
import { Link } from "react-router-dom";
import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Server, ArrowRightLeft, ShieldCheck, Lightbulb, Rocket, Headset } from "lucide-react";
import { getPublishedCaseStudies, getFeaturedCaseStudies, getPublishedSelectedWork } from "@/lib/case-studies-store";

const categories = [
  "All",
  "Infrastructure & Operations",
  "Migration & Onboarding",
  "Security & Compliance",
  "Advisory & Modernization",
  "Platform Delivery",
  "Managed Support & Reliability",
];

const categoryIcons: Record<string, React.ElementType> = {
  "Infrastructure & Operations": Server,
  "Migration & Onboarding": ArrowRightLeft,
  "Security & Compliance": ShieldCheck,
  "Advisory & Modernization": Lightbulb,
  "Platform Delivery": Rocket,
  "Managed Support & Reliability": Headset,
};

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const allFeatured = getFeaturedCaseStudies();
  const allSelected = getPublishedSelectedWork();

  const filteredFeatured = activeFilter === "All"
    ? allFeatured
    : allFeatured.filter((c) => c.category === activeFilter);

  const filteredSelected = activeFilter === "All"
    ? allSelected
    : allSelected.filter((c) => c.category === activeFilter);

  return (
    <SidebarLayout>
      <section className="pt-20 pb-16 grid-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto px-4 md:px-6">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
            Case <span className="text-gradient">Studies</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-2">
            Selected infrastructure, migration, security, and modernization engagements.
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Explore examples of how Beyond the Stack helps businesses improve performance, strengthen resilience, reduce technical risk, and modernize critical infrastructure.
          </p>
        </div>
      </section>

      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeFilter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filteredFeatured.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-heading text-2xl font-bold mb-8">Featured</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {filteredFeatured.map((cs) => {
                const Icon = categoryIcons[cs.category] || Server;
                return (
                  <Link
                    key={cs.id}
                    to={`/case-studies/${cs.slug}`}
                    className="group flex flex-col p-6 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-surface-hover transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Icon className="text-primary" size={18} strokeWidth={1.5} />
                      <span className="text-xs text-primary font-medium">{cs.category}</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {cs.title}
                    </h3>
                    <span className="text-xs text-muted-foreground mb-3">{cs.clientType}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{cs.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      View case study <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {filteredSelected.length > 0 && (
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-heading text-2xl font-bold mb-8">Selected Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSelected.map((item) => (
                <div key={item.id} className="p-5 rounded-lg border border-border bg-background hover:border-primary/20 transition-all">
                  <span className="text-xs text-primary font-medium mb-2 block">{item.category}</span>
                  <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {filteredFeatured.length === 0 && filteredSelected.length === 0 && (
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <p className="text-muted-foreground">No case studies found for this category.</p>
          </div>
        </section>
      )}

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">Discuss your environment</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            If you need a senior infrastructure partner for optimization, migration, security, compliance readiness, or modernization work, get in touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Book a Consultation <ArrowRight className="ml-1" size={18} /></Link>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </SidebarLayout>
  );
};

export default CaseStudies;
