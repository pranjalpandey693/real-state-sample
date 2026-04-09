import PageHero from '../components/PageHero';
import ReviewsSection from '../components/ReviewsSection';

const ReviewsPage = () => {
  return (
    <>
      <PageHero
        title="Client Reviews"
        subtitle="What buyers and sellers say about the experience, communication, and final results."
      />
      <ReviewsSection />
    </>
  );
};

export default ReviewsPage;
