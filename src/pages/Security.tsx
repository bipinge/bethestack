import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { KeyRound, Lock, Server, FileText, Bug, Mail } from "lucide-react";

const controls = [
  {
    icon: KeyRound,
    title: "Access management",
    points: [
      "Least-privilege, time-scoped access to client systems.",
      "Key-based authentication preferred over passwords.",
      "Access revoked at the end of every engagement.",
      "Administrative areas of this site require an authenticated account with a server-side role check.",
    ],
  },
  {
    icon: Lock,
    title: "Data in transit and at rest",
    points: [
      "This website is served over HTTPS.",
      "Credentials and sensitive material are exchanged through secure channels, never plain-text email.",
      "Application data is stored in a managed cloud database with row-level access rules.",
    ],
  },
  {
    icon: Server,
    title: "Platform and hosting",
    points: [
      "Hosted on Lovable's managed cloud platform, which provides the underlying hosting, database, and authentication services.",
      "Platform-level patching and infrastructure maintenance are handled by the platform provider.",
      "Application-level configuration and access rules are maintained by Beyond the Stack.",
    ],
  },
  {
    icon: FileText,
    title: "Data handling",
    points: [
      "Only the information needed to respond to enquiries and deliver services is collected.",
      "No advertising or cross-site tracking is used on this site.",
      "Retention and deletion practices are described in the privacy policy.",
    ],
  },
];

const Security = () => (
  <SidebarLayout>
    <PageHero
      title="Security &"
      highlight="trust"
      intro="How Beyond the Stack handles access, data, and security for this website and for client engagements."
    />

    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="p-5 rounded-lg border border-border bg-card text-sm text-muted-foreground leading-relaxed space-y-2">
          <p>
            This page is maintained by Beyond the Stack to answer common security and privacy questions about our
            website and services. It is a description of current practices, not a certification or an independent audit
            result.
          </p>
          <p>
            Responsibilities are shared: the hosting platform provides infrastructure, database, and authentication
            capabilities; Beyond the Stack configures and operates the application and its access rules; clients remain
            responsible for their own accounts, credentials, and internal policies.
          </p>
        </div>
      </div>
    </section>

    <section className="pb-16">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {controls.map((c) => (
            <div key={c.title} className="p-6 rounded-lg border border-border bg-card">
              <c.icon className="text-primary mb-3" size={24} strokeWidth={1.5} />
              <h2 className="font-heading text-base font-semibold mb-3">{c.title}</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
                {c.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-10">
        <div>
          <h2 className="font-heading text-xl font-bold mb-3 flex items-center gap-2">
            <Bug className="text-primary" size={20} strokeWidth={1.5} /> Reporting a vulnerability
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            If you believe you have found a security issue affecting this website, email{" "}
            <a href="mailto:hello@bethestack.com" className="text-primary hover:underline">
              hello@bethestack.com
            </a>{" "}
            with steps to reproduce. Please do not publicly disclose the issue before we have had a reasonable
            opportunity to respond. Reports are acknowledged and triaged as a priority.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-xl font-bold mb-3 flex items-center gap-2">
            <Mail className="text-primary" size={20} strokeWidth={1.5} /> Security contact
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            For security questions, incident notifications, NDAs, or data processing agreements, contact{" "}
            <a href="mailto:hello@bethestack.com" className="text-primary hover:underline">
              hello@bethestack.com
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-heading text-xl font-bold mb-3">Compliance</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Beyond the Stack supports clients with PCI DSS and NIS2 readiness work — gap analysis, hardening, and
            evidence preparation. That is advisory and engineering support; certification decisions are made by
            qualified auditors and assessors, and no certification is claimed here for this website or our services.
          </p>
        </div>

        <Button asChild>
          <Link to="/contact">Contact us about security</Link>
        </Button>
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default Security;
