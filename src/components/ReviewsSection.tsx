import { motion } from 'framer-motion';
import { reviews } from '../data/reviews';
import ReviewCard from './ReviewCard';

const ReviewsSection = () => {
  return (
    <section id="reviews" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">Client Reviews</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900 sm:text-4xl">Trusted by buyers and sellers</h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
