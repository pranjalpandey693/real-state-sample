import ContactForm from '../components/ContactForm';
import PageHero from '../components/PageHero';
import { pageHeroImages } from '../data/pageHeroImages';

const ContactPage = () => {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Ready to make a move? Reach out today and let's plan your next step with confidence."
        backgroundImage={pageHeroImages.contact}
      />
      <ContactForm />
    </>
  );
};

export default ContactPage;
