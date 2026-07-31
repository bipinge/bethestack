import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const severities = [
  {
    level: "P1 — Critical",
    definition: "Production down, data loss risk, or active security incident.",
    response: "Within 30 minutes",
    updates: "Every 60 minutes until mitigated",
  },
  {
    level: "P2 — High",
    definition: "Major degradation, partial outage, or a failing critical service.",
    response: "Within 2 business hours",
    updates: "Every 4 hours",
  },
  {
    level: "P3 — Normal",
    definition: "Non-blocking issue, configuration change, or scheduled work.",
    response: "Within 1 business day",
    updates: "On progress",
  },
  {
    level: "P4 — Low",
    definition: "Questions, advisory requests, and improvement suggestions.",
    response: "Within 2 business days",
    updates: "On completion",
  },
];

const commitments = [
  { title: "Proactive monitoring", desc: "Service, resource, and availability checks with alerting on retainer-managed environments." },
  { title: "Patch management", desc: "Security patching on an agreed cadence, with maintenance windows communicated in advance." },
  { title: "Backup verification", desc: "Scheduled backups with periodic restore testing where backup management is in scope." },
  { title: "Change control", desc: "Planned changes are documented, staged where possible, and carry a rollback plan." },
  { title: "Monthly reporting", desc: "Incidents, patching activity, backup status, and recommendations, delivered monthly." },
  { title: "Named escalation path", desc: "A direct emergency contact channel, not a shared ticket queue." },
];

const SLA = () => (
  <SidebarLayout>
    <PageHero
      title="Service level"
      highlight="commitments"
      intro="Target response times, severity definitions, and the operational commitments that apply to managed retainer engagements."
    />

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h2 className="font-heading text-xl font-bold mb-6">Severity and response targets</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-card">
              <tr className="text-left">
                <th className="p-4 font-heading font-semibold">Severity</th>
                <th className="p-4 font-heading font-semibold">Definition</th>
                <th className="p-4 font-heading font-semibold">Response target</th>
                <th className="p-4 font-heading font-semibold">Updates</th>
              </tr>
            </thead>
            <tbody>
              {severities.map((s) => (
                <tr key={s.level} className="border-t border-border">
                  <td className="p-4 font-semibold text-foreground whitespace-nowrap">{s.level}</td>
                  <td className="p-4 text-muted-foreground">{s.definition}</td>
                  <td className="p-4 text-muted-foreground whitespace-nowrap">{s.response}</td>
                  <td className="p-4 text-muted-foreground">{s.updates}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Response target means the time to acknowledge and begin work, not the time to full resolution. Targets apply to
          agreed retainer plans; project and advisory engagements follow the schedule in their statement of work.
        </p>
      </div>
    </section>

    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <h2 className="font-heading text-2xl font-bold text-center mb-12">Operational commitments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commitments.map((c) => (
            <div key={c.title} className="p-6 rounded-lg border border-border bg-background">
              <h3 className="font-heading text-base font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="font-heading text-xl font-bold mb-4">Exclusions</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground text-sm leading-relaxed">
          <li>Outages caused by third-party providers, upstream networks, or datacenter facilities outside our control.</li>
          <li>Issues arising from changes made by your team or another vendor without prior coordination.</li>
          <li>Application-level bugs in software we did not build or maintain, beyond diagnosis and advice.</li>
          <li>Work requested outside the agreed scope, until a change request is approved.</li>
        </ul>
        <Button asChild className="mt-8">
          <Link to="/contact">Discuss a service level</Link>
        </Button>
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default SLA;
