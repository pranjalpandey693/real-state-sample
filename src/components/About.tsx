import { motion } from "framer-motion";

const strengths = [
  "Strong negotiation skills",
  "Deep local market knowledge",
  "Client-first guidance you can trust",
];

const About = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-stretch lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center md:justify-start"
        >
          <img
            src="/image.png"
            alt="Cristiana Verro portrait"
            className="h-auto max-h-[620px] w-auto max-w-full rounded-2xl bg-zinc-100 object-contain shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex h-full flex-col justify-between"
        >
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-zinc-500">
              About Cristiana
            </p>
            <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
              Professional guidance with a personal touch
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-600">
              I believe great real estate service starts with listening. Whether
              you are buying your first home or selling a cherished property, I
              focus on strategy, communication, and a calm process from start to
              finish.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              I am proud to represent clients with Deco Realty Group and to
              build my business through long-term trust, referrals, and
              consistent results.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              My process is simple: understand your goals, create a clear plan,
              and execute with attention to detail. From pricing analysis and
              staging advice to negotiations and closing support, every step is
              designed to protect your interests and reduce stress.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              I work closely with buyers, sellers, and families relocating into
              new neighborhoods, offering local insights and honest
              recommendations so you can move forward with confidence.
            </p>
          </div>

          <div className="mt-6">
            <ul className="space-y-3">
              {strengths.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-zinc-700"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-900" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <p className="rounded-xl bg-zinc-100 px-4 py-3 text-zinc-700">
                Luxury Homes
              </p>
              <p className="rounded-xl bg-zinc-100 px-4 py-3 text-zinc-700">
                Family Properties
              </p>
              <p className="rounded-xl bg-zinc-100 px-4 py-3 text-zinc-700">
                Relocation Support
              </p>
              <p className="rounded-xl bg-zinc-100 px-4 py-3 text-zinc-700">
                Smart Pricing Strategy
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
