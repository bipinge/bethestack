import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FinalCTA = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 grid-pattern" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />

    <div className="container relative mx-auto px-4 md:px-6 text-center">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
        Need a senior infrastructure <span className="text-gradient">partner</span>?
      </h2>
      <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
        Whether you need optimization, migration, onboarding, hardening, or compliance-focused technical support, Beyond the Stack helps you move forward with confidence.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="hero" size="lg" asChild>
          <Link to="/contact">
            Book a Consultation <ArrowRight className="ml-1" size={18} />
          </Link>
        </Button>
        <Button variant="hero-outline" size="lg" asChild>
          <Link to="/contact">Contact Us</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default FinalCTA;
