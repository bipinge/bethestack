import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center grid-pattern overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

    <div className="container relative mx-auto px-4 md:px-6 pt-24 pb-16">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-fade-in">
          <span className="text-gradient">Beyond the Stack</span>
        </h1>
        <p className="text-xl sm:text-2xl text-foreground/90 font-medium mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          Performance, security, migration, and infrastructure expertise for serious digital businesses.
        </p>
        <p className="text-base text-muted-foreground max-w-2xl leading-relaxed mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          We help businesses optimize, secure, migrate, and modernize critical infrastructure with senior-level technical execution. From server performance and onboarding to compliance readiness and operational hardening, Beyond the Stack delivers hands-on expertise where reliability matters most.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">
              Book a Consultation <ArrowRight className="ml-1" size={18} />
            </Link>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <Link to="/services">Explore Services</Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground animate-fade-in" style={{ animationDelay: "0.4s" }}>
          15+ years of hands-on infrastructure and server operations experience.
        </p>
      </div>
    </div>
  </section>
);

export default Hero;
