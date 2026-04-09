import { motion } from 'framer-motion';
import type { Property } from '../data/properties';

type PropertyCardProps = {
  property: Property;
};

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-2xl shadow-md"
    >
      <img src={property.image} alt={property.title} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-900/25 to-transparent opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-lg font-semibold">{property.title}</h3>
        <p className="mt-1 text-sm text-zinc-200">Sold for {property.price}</p>
      </div>
    </motion.article>
  );
};

export default PropertyCard;
