import GeneralCard from '../GeneralCard/GeneralCard';
const OurFeaturesCards = () => {

    const generalCards = [
            {
                img: "/assets/images/feature-1.svg",
                title: "Thematic Learning",
                description: "Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant."
            },
            {
                img: "/assets/images/network.svg",
                title: "STEAM Education",
                description: "We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
            },
            {
                img: "/assets/images/feature-3.svg",
                title: "Language Immersion",
                description: "Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
            },
            {
                img: "/assets/images/feature-4.svg",
                title: "Art and Creativity",
                description: "Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms."
            },
            {
                img: "/assets/images/feature-5.svg",
                title: "Outdoor Education",
                description: "Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
            },
            {
                img: "/assets/images/feature-6.svg",
                title: "Play-Based Learning",
                description: "Play is an integral part of early childhood education. Our play-based approach enhances social skills, emotional development, and imaginative thinking."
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
}

export default OurFeaturesCards
