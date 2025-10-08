import GeneralCard from '../GeneralCard/GeneralCard';
import "./OurBenefitsCards.css"

const OurBenefitsCards = () => {
    const generalCards = [
        {
            img: "/assets/images/Benefits-1.svg",
            title: "Holistic Learning Approach",
            description: "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
        },
        {
            img: "/assets/images/Benefits-2.svg",
            title: "Experienced Educators",
            description: "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
        },
        {
            img: "/assets/images/Benefits-3.svg",
            title: "Nurturing Environment",
            description: "We prioritize safety and provide a warm and caring atmosphere for every child.",
        },
        {
            img: "/assets/images/Benefits-4.svg",
            title: "Play-Based Learning",
            description: "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
        },
        {
            img: "/assets/images/Benefits-5.svg",
            title: "Individualized Attention",
            description: "Our small class sizes enable personalized attention, catering to each child's unique needs.",
        },
        {
            img: "/assets/images/Benefits-6.svg",
            title: "Parent Involvement",
            description: "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
        }
    ]

    return (
        <div className='general-cards-container'>
            {generalCards.map((card, index) => (
                <GeneralCard
                    key={index}
                    img={card.img}
                    title={card.title}
                    description={card.description}
                />
            ))}
        </div>
    );
};
export default OurBenefitsCards;