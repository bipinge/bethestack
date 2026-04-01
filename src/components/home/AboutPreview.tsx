import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const AboutPreview = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
          Experienced, hands-on, and <span className="text-gradient">accountable</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Beyond the Stack is built around practical infrastructure expertise gained through more than 15 years of real-world technical work. The focus is simple: deliver dependable server, performance, migration, and security outcomes without unnecessary noise, bloated process, or generic support layers.
        </p>
        <Button variant="hero-outline" asChild>
          <Link to="/about">
            About Beyond the Stack <ArrowRight className="ml-1" size={16} />
          </Link>
        </Button>
      </div>
    </div>
  </section>
);

export default AboutPreview;
