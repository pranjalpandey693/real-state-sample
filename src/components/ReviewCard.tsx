import type { Review } from '../data/reviews';

type ReviewCardProps = {
  review: Review;
};

const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <article className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition hover:shadow-lg">
      <div className="mb-3 text-amber-500" aria-label={`${review.rating} star review`}>
        {'★'.repeat(review.rating)}
      </div>
      <p className="text-zinc-600">"{review.text}"</p>
      <p className="mt-5 text-sm font-semibold text-zinc-900">{review.name}</p>
    </article>
  );
};

export default ReviewCard;
