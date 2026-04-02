import { useParams, Link } from "react-router-dom";
import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Calendar, Building2, Tag } from "lucide-react";
import { getCaseStudyBySlug } from "@/lib/case-studies-store";

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!study) {
    return (
      <SidebarLayout>
        <div className="pt-20 pb-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="font-heading text-3xl font-bold mb-4">Case study not found</h1>
            <p className="text-muted-foreground mb-8">This case study may not exist or has been removed.</p>
            <Button variant="hero-outline" asChild>
              <Link to="/case-studies"><ArrowLeft className="mr-1" size={16} /> Back to Case Studies</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </SidebarLayout>
    );
  }

  return (
    <SidebarLayout>
      <section className="pt-20 pb-12 grid-pattern relative">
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
      <Footer />
    </SidebarLayout>
  );
};

export default CaseStudyDetail;
