import PageHero from '../components/PageHero';
import { pageHeroImages } from '../data/pageHeroImages';
import PropertiesGrid from '../components/PropertiesGrid';

const PropertiesPage = () => {
  return (
    <>
      <PageHero
        title="Sold Properties"
        subtitle="A curated portfolio of sold homes showcasing premium presentation, negotiation strength, and successful closings."
        backgroundImage={pageHeroImages.properties}
      />
      <PropertiesGrid />
    </>
  );
};

export default PropertiesPage;
