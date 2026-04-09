import ContactForm from '../components/ContactForm';
import PageHero from '../components/PageHero';

const ContactPage = () => {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Ready to make a move? Reach out today and let's plan your next step with confidence."
      />
      <ContactForm />
    </>
  );
};

export default ContactPage;
