type PageHeroProps = {
  title: string;
  subtitle: string;
  backgroundImage: string;
};

const PageHero = ({ title, subtitle, backgroundImage }: PageHeroProps) => {
  return (
    <section className="relative min-h-[18rem] overflow-hidden border-b border-zinc-200 sm:min-h-[22rem]">
      <img src={backgroundImage} alt={`${title} cover`} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-zinc-950/50" />

      <div className="relative mx-auto flex min-h-[18rem] max-w-7xl items-end px-4 pb-10 pt-14 sm:min-h-[22rem] sm:px-6 sm:pb-12 lg:px-8">
        <div className="max-w-4xl text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-200 sm:text-sm">Cristiana Verro | Deco Realty Group</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-zinc-100 sm:text-lg">{subtitle}</p>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
