import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/layout/PageHero";

export interface LegalSection {
  heading: string;
  body: string[];
  list?: string[];
}

interface LegalPageProps {
  title: string;
  highlight?: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  note?: string;
}

const LegalPage = ({ title, highlight, intro, updated, sections, note }: LegalPageProps) => (
  <SidebarLayout>
    <PageHero title={title} highlight={highlight} intro={intro} />

    <section className="py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-10">
          Last updated: {updated}
        </p>

        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-heading text-xl font-bold mb-3">{s.heading}</h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.list && (
                  <ul className="list-disc pl-5 space-y-1">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {note && (
          <p className="mt-12 p-4 rounded-lg border border-border bg-card text-sm text-muted-foreground">
            {note}
          </p>
        )}
      </div>
    </section>

    <Footer />
  </SidebarLayout>
);

export default LegalPage;
