type PageHeroProps = {
  title: string;
  subtitle: string;
};

const PageHero = ({ title, subtitle }: PageHeroProps) => {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold text-zinc-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-zinc-600">{subtitle}</p>
      </div>
    </section>
  );
};

export default PageHero;
