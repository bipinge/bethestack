import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Mail, Clock, Shield, ArrowRight, Phone, MessageCircle, AlertTriangle } from "lucide-react";

const serviceOptions = [
  "Infrastructure Optimization",
  "Migration",
  "Onboarding",
  "Security Scan",
  "PCI DSS Readiness",
  "NIS2 Readiness",
  "Ongoing Server Management",
  "Digital Transformation",
  "AI-Enabled Advisory",
  "Managed Support",
  "Emergency Support",
  "Other",
];

const reasons = [
  { icon: Shield, text: "Security assessment or hardening" },
  { icon: ArrowRight, text: "Migration planning or execution" },
  { icon: Clock, text: "Performance or uptime concerns" },
  { icon: Mail, text: "Compliance readiness support" },
  { icon: AlertTriangle, text: "Emergency infrastructure support" },
];

const Contact = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Message received",
      description: "We'll review your inquiry and respond within one business day.",
    });
  };

  return (
    <>
      <section className="pt-20 pb-16 grid-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container relative mx-auto px-4 md:px-6">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
            Get in <span className="text-gradient">touch</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Tell us what you are dealing with — performance issues, migration planning, onboarding, security concerns, compliance pressure, or ongoing infrastructure management. We'll review the request and come back with a practical next step.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="p-12 rounded-lg border border-primary/20 bg-card text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
                    <Send className="text-primary" size={28} />
                  </div>
                  <h2 className="font-heading text-2xl font-bold mb-3">Thank you</h2>
                  <p className="text-muted-foreground">
                    We've received your inquiry and will respond within one business day with a practical next step.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium text-foreground mb-1.5 block">Name *</label>
                      <Input id="name" required placeholder="Your name" className="bg-card border-border" />
                    </div>
                    <div>
                      <label htmlFor="company" className="text-sm font-medium text-foreground mb-1.5 block">Company</label>
                      <Input id="company" placeholder="Company name" className="bg-card border-border" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                      <Input id="email" type="email" required placeholder="you@company.com" className="bg-card border-border" />
                    </div>
                    <div>
                      <label htmlFor="website" className="text-sm font-medium text-foreground mb-1.5 block">Website / Domain</label>
                      <Input id="website" placeholder="yoursite.com" className="bg-card border-border" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="service" className="text-sm font-medium text-foreground mb-1.5 block">Service Needed</label>
                      <Select>
                        <SelectTrigger className="bg-card border-border">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt} value={opt.toLowerCase().replace(/\s+/g, "-")}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="text-sm font-medium text-foreground mb-1.5 block">Preferred Timeline</label>
                      <Select>
                        <SelectTrigger className="bg-card border-border">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="urgent">Urgent (within days)</SelectItem>
                          <SelectItem value="soon">Soon (within weeks)</SelectItem>
                          <SelectItem value="planned">Planned (1-3 months)</SelectItem>
                          <SelectItem value="exploring">Just exploring</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="description" className="text-sm font-medium text-foreground mb-1.5 block">Brief Description *</label>
                    <Textarea
                      id="description"
                      required
                      rows={5}
                      placeholder="Describe your situation, challenges, or what you need help with..."
                      className="bg-card border-border resize-none"
                    />
                  </div>
                  <Button variant="hero" size="lg" type="submit">
                    Send Inquiry <Send className="ml-1" size={16} />
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-heading text-base font-semibold text-foreground mb-4">Reasons to reach out</h3>
                <ul className="space-y-4">
                  {reasons.map((r) => (
                    <li key={r.text} className="flex items-center gap-3">
                      <r.icon className="text-primary shrink-0" size={18} strokeWidth={1.5} />
                      <span className="text-sm text-muted-foreground">{r.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="font-heading text-base font-semibold text-foreground mb-3">Direct contact</h3>
                <a href="mailto:contact@bethestack.com" className="text-sm text-primary hover:underline block mb-2">
                  contact@bethestack.com
                </a>
                <a href="tel:+919747676906" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1.5 mb-2">
                  <Phone size={14} /> +91 97476 76906
                </a>
                <a href="https://wa.me/919747676906" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-green-400 flex items-center gap-1.5 mb-3">
                  <MessageCircle size={14} /> WhatsApp
                </a>
                <p className="text-xs text-muted-foreground">
                  We typically respond within one business day.
                </p>
              </div>

              {/* Emergency Support Card */}
              <div className="p-6 rounded-lg border border-primary/30 bg-primary/5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="text-primary" size={18} />
                  <h3 className="font-heading text-base font-semibold text-foreground">Emergency Support</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  For critical infrastructure issues requiring immediate attention.
                </p>
                <div className="space-y-2">
                  <a href="tel:+919747676906" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <Phone size={14} /> Call now
                  </a>
                  <a href="https://wa.me/919747676906?text=Emergency%20support%20needed" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-400 hover:underline">
                    <MessageCircle size={14} /> WhatsApp Emergency
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
