import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-zinc-950 text-white sm:min-h-[92vh] lg:min-h-[calc(100vh-72px)]">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=80"
          alt="Luxury home exterior"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-zinc-900/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-8"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-300 sm:text-sm">
            Cristiana Verro | Deco Realty Group
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl">
            Bringing confidence to every move in luxury real estate
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-100 sm:text-lg sm:leading-8">
            A calm, relationship-first experience for buyers and sellers who expect thoughtful strategy, clear
            communication, and elevated results.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.16em] text-zinc-200 sm:text-sm">
            <span className="rounded-full border border-white/35 px-3 py-1.5">Buying</span>
            <span className="rounded-full border border-white/35 px-3 py-1.5">Selling</span>
            <span className="rounded-full border border-white/35 px-3 py-1.5">Investment Guidance</span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 sm:mt-12">
            <Link
              to="/contact"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              Work With Cristiana
            </Link>
            <Link
              to="/properties"
              className="rounded-full border border-white/50 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Sold Properties
            </Link>
          </div>

          <div className="mt-8 grid max-w-2xl gap-3 text-sm text-zinc-200 sm:grid-cols-3">
            <p>Personalized strategy from consultation to closing.</p>
            <p>Market-focused pricing and confident negotiation.</p>
            <p>Responsive communication at every stage.</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-zinc-200">
            <a
              href="https://www.instagram.com/cristiana.verro?igsh=YWdscG50M3B3bHk2"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition hover:text-white"
            >
              @cristiana.verro
            </a>
            <a
              href="https://www.instagram.com/decorealtygroupinc/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition hover:text-white"
            >
              Deco Realty Group
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
        >
          <article className="rounded-2xl border border-white/25 bg-white/6 p-4 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">Performance</p>
            <p className="mt-1.5 text-2xl font-semibold">50+</p>
            <p className="text-sm text-zinc-200">Properties sold with strategic pricing and negotiation.</p>
          </article>

          <article className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">Client-first approach</p>
            <p className="mt-2 text-3xl font-semibold">5 years</p>
            <p className="text-zinc-200">Local expertise backed by trusted, relationship-driven service.</p>
          </article>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
