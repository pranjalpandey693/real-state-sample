import About from "../components/About";
import PageHero from "../components/PageHero";
import { pageHeroImages } from "../data/pageHeroImages";

const AboutPage = () => {
  return (
    <>
      <PageHero
        title="meet Cristiana Verro."
        subtitle="A conscientious real estate advisor with a knack for meeting her clients needs, every time."
        backgroundImage={pageHeroImages.about}
      />
      <About />
    </>
  );
};

export default AboutPage;
