import Hero from "../../components/Hero/Hero";
import OurBenefits from "../../components/OurBenefits/OurBenefits";
import OurTestimonials from "../../components/OurTestimonials/OurTestimonials";
import FAQ from "../../components/FAQ/FAQ";
import OurPages from "../../components/OurPages/OurPages";
import Container from "../../components/Container/Container";

const Home = () => {
  return (
    <>
      <Container>
        <Hero />
        <OurBenefits />
        <OurTestimonials />
        <FAQ />
        <OurPages />
      </Container>
    </>
  );
};

export default Home;
