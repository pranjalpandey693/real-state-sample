import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const statItems = [
  { label: 'Properties Sold', value: '50+' },
  { label: 'Years Experience', value: '5' },
  { label: 'Client Satisfaction', value: '98%' },
];

const storyBlocks = [
  {
    title: 'Relationship-first real estate guidance',
    text: 'Every move starts with listening. I tailor a strategy around your priorities, timeline, and lifestyle so each decision feels clear and confident.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Refined marketing and sharp negotiation',
    text: 'From property presentation to offer strategy, I blend modern marketing with market expertise to help clients buy smart and sell strong.',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
  },
];

const posterBlocks = [
  {
    title: 'Trusted Advisor. Results-Driven.',
    subtitle: 'A premium service experience designed for buyers and sellers who value clarity, speed, and care.',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80',
  },
  {
    title: 'Luxury homes, personalized strategy.',
    subtitle: 'From first showing to final closing, every detail is handled with intention and professionalism.',
    image:
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1800&q=80',
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center text-lg leading-8 text-zinc-600"
          >
            A luxury service experience inspired by top-tier agent brands, designed to feel modern, welcoming, and
            results-focused.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 grid gap-4 sm:grid-cols-3"
          >
            {statItems.map((stat) => (
              <article key={stat.label} className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6 text-center shadow-sm">
                <p className="text-3xl font-semibold text-zinc-900">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
              </article>
            ))}
          </motion.div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/about" className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-800">
              Learn About Cristiana
            </Link>
            <Link to="/reviews" className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-800">
              Read Client Reviews
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {storyBlocks.map((block, index) => {
            const reverse = index % 2 === 1;
            const poster = posterBlocks[index];

            return (
              <div key={block.title} className="space-y-12">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className={`grid items-center gap-8 rounded-3xl bg-white p-4 shadow-sm sm:p-8 lg:grid-cols-2 ${
                    reverse ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <img
                    src={block.image}
                    alt={block.title}
                    className="h-72 w-full rounded-2xl object-cover sm:h-80 lg:h-[26rem]"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Editorial Feature</p>
                    <h2 className="mt-3 text-3xl font-semibold leading-tight text-zinc-900 sm:text-4xl">{block.title}</h2>
                    <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">{block.text}</p>
                    <Link
                      to="/contact"
                      className="mt-7 inline-flex rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
                    >
                      Start Your Home Journey
                    </Link>
                  </div>
                </motion.article>

                {poster ? (
                  <motion.article
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65 }}
                    className="relative left-1/2 right-1/2 min-h-[50vh] w-screen -translate-x-1/2 overflow-hidden sm:min-h-[58vh]"
                  >
                    <img src={poster.image} alt={poster.title} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-zinc-950/55" />
                    <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
                      <div className="max-w-3xl text-white">
                        <p className="text-xs uppercase tracking-[0.2em] text-zinc-200 sm:text-sm">Luxury Portfolio</p>
                        <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">{poster.title}</h2>
                        <p className="mt-5 text-base leading-7 text-zinc-100 sm:text-lg">{poster.subtitle}</p>
                      </div>
                    </div>
                  </motion.article>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default HomePage;
