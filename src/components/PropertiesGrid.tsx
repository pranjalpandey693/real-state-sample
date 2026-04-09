import { motion } from 'framer-motion';
import { properties } from '../data/properties';
import PropertyCard from './PropertyCard';

const PropertiesGrid = () => {
  return (
    <section id="properties" className="bg-zinc-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Sold Properties</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900 sm:text-4xl">Recent success stories</h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PropertiesGrid;
