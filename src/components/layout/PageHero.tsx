interface PageHeroProps {
  title: string;
  highlight?: string;
  intro: string;
}

const PageHero = ({ title, highlight, intro }: PageHeroProps) => (
  <section className="pt-20 pb-16 grid-pattern relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
    <div className="container relative mx-auto px-4 md:px-6 max-w-3xl">
      <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h1>
      <p className="text-lg text-muted-foreground leading-relaxed">{intro}</p>
    </div>
  </section>
);

export default PageHero;
