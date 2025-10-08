import HeadOfSection from "../HeadOfSection/HeadOfSection";
import Slider from "../Slider/Slider";
import TestimonialsCard from "../TestimonialsCard/TestimonialsCard";

const OurTestimonials = () => {
    const info =
    {
        title1: "Their Happy Words 🤗",
        title2: "Our Testimonials",
        describtion: "Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.",
    };
    const testimonialsCards = [
        {
            img: "/assets/images/Testimonials-1.svg",
            name: "Jennifer B",
            description: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!"
        },
        {
            img: "/assets/images/Testimonials-2.svg",
            name: "David K",
            description: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment."
        },
        {
            img: "/assets/images/Testimonials-3.svg",
            name: "Emily L",
            description: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers."
        },
        {
            img: "/assets/images/Testimonials-1.svg",
            name: "Michael R",
            description: "The play-based learning approach here is fantastic. My child is always happy to go to school and has developed so many new skills."
        },
        {
            img: "/assets/images/Testimonials-2.svg",
            name: "Sarah C",
            description: "I appreciate the strong partnership between the school and parents. It feels like we're a team working for my child's future."
        }
    ];
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <Slider CardComponent={TestimonialsCard} cards={testimonialsCards} visibleCount={3}/>
        </section>
    )
}

export default OurTestimonials
