import { Link } from "react-router-dom";
import { useEffect } from "react";
import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceSection {
  title: string;
  content?: string;
  bullets?: string[];
}

interface RelatedLink {
  label: string;
  to: string;
}

interface ServiceLandingPageProps {
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  sections: ServiceSection[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  relatedLinks?: RelatedLink[];
}

const ServiceLandingPage = ({
  seoTitle,
  seoDescription,
  heroTitle,
  heroSubtitle,
  intro,
  sections,
  ctaTitle,
  ctaText,
  ctaButton,
  relatedLinks,
}: ServiceLandingPageProps) => {
  useEffect(() => {
    document.title = seoTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", seoDescription);
  }, [seoTitle, seoDescription]);

  return (
    <SidebarLayout>
      {/* Hero */}
      <section className="pt-20 pb-16 grid-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto px-4 md:px-6">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
            {heroTitle.includes(" ") ? (
              <>
                {heroTitle.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-gradient">{heroTitle.split(" ").at(-1)}</span>
              </>
            ) : (
              <span className="text-gradient">{heroTitle}</span>
            )}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{heroSubtitle}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-muted-foreground leading-relaxed max-w-3xl text-base">{intro}</p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="pb-16">
        <div className="container mx-auto px-4 md:px-6 space-y-16">
          {sections.map((section, i) => (
            <div key={i}>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">{section.title}</h2>
              {section.content && (
                <p className="text-muted-foreground leading-relaxed max-w-3xl">{section.content}</p>
              )}
              {section.bullets && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl">
                  {section.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card"
                    >
                      <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} />
                      <span className="text-sm text-muted-foreground leading-relaxed">{bullet}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related Links */}
      {relatedLinks && relatedLinks.length > 0 && (
        <section className="pb-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">Related Services</h2>
            <div className="flex flex-wrap gap-3">
              {relatedLinks.map((link) => (
                <Button key={link.to} variant="hero-outline" size="sm" asChild>
                  <Link to={link.to}>
                    {link.label} <ArrowRight className="ml-1" size={14} />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">{ctaTitle}</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">{ctaText}</p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">
              {ctaButton} <ArrowRight className="ml-1" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </SidebarLayout>
  );
};

export default ServiceLandingPage;
