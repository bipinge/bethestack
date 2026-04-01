import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Shield, Zap, Eye, Wrench, Users, Target } from "lucide-react";

const expertise = [
  "Server & hosting management",
  "Infrastructure optimization",
  "Cloud & platform migrations",
  "Security scanning & hardening",
  "PCI DSS readiness support",
  "NIS2 readiness support",
  "Performance tuning",
  "Compliance gap analysis",
  "Environment onboarding",
  "Architecture review",
  "Incident prevention",
  "Digital transformation advisory",
];

const differentiators = [
  { icon: Wrench, title: "Hands-on execution", desc: "Not a slide-deck consultancy. Work gets done, not just recommended." },
  { icon: Eye, title: "Operational clarity", desc: "Every engagement produces documented, understandable, maintainable outcomes." },
  { icon: Shield, title: "Security-first thinking", desc: "Hardening, risk reduction, and control improvement are embedded in the approach." },
  { icon: Target, title: "Outcome-focused", desc: "Success is measured by results — faster systems, smoother migrations, stronger controls." },
  { icon: Users, title: "Direct access", desc: "No account managers or layers. You work directly with senior expertise." },
  { icon: Zap, title: "Efficient delivery", desc: "Lean, focused, and practical. No bloated processes or unnecessary complexity." },
];

const About = () => (
  <>
    <Navbar />
    <main>
      <section className="pt-32 pb-16 grid-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto px-4 md:px-6 max-w-3xl">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
            About <span className="text-gradient">Beyond the Stack</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Beyond the Stack exists for businesses that need experienced technical ownership across infrastructure, performance, migrations, security, and compliance-related improvement work.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold mb-6">The approach</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The approach is hands-on, practical, and grounded in operational reality. The goal is not to add noise, but to deliver stable, secure, and well-structured environments that support long-term business growth.
            </p>
            <p>
              With more than <strong className="text-foreground">15 years of hands-on experience</strong> in server management, hosting operations, infrastructure optimization, migrations, security hardening, and compliance support, Beyond the Stack brings senior judgment to every engagement.
            </p>
            <p>
              This is not outsourced helpdesk support. It is direct technical involvement from someone who has built, secured, migrated, and maintained production infrastructure across industries and scale levels.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading text-2xl font-bold text-center mb-12">What makes the approach different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {differentiators.map((d) => (
              <div key={d.title} className="p-6 rounded-lg border border-border bg-background">
                <d.icon className="text-primary mb-3" size={24} strokeWidth={1.5} />
                <h3 className="font-heading text-base font-semibold text-foreground mb-2">{d.title}</h3>
                <p className="text-sm text-muted-foreground">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold mb-8">Areas of expertise</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {expertise.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                <CheckCircle className="text-primary shrink-0" size={16} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-bold mb-4">Why clients work with Beyond the Stack</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Because they need a dependable infrastructure partner who brings senior judgment, practical execution, and operational discipline — without the overhead of building a full internal function or relying on generic managed services.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">Start a Conversation <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
