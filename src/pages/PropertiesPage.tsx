import PageHero from '../components/PageHero';
import PropertiesGrid from '../components/PropertiesGrid';

const PropertiesPage = () => {
  return (
    <>
      <PageHero
        title="Sold Properties"
        subtitle="A curated portfolio of sold homes showcasing premium presentation, negotiation strength, and successful closings."
      />
      <PropertiesGrid />
    </>
  );
};

export default PropertiesPage;
