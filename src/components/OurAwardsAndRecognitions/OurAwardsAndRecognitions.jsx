import GeneralCard from '../GeneralCard/GeneralCard'
import HeadOfSection from '../HeadOfSection/HeadOfSection'
import Slider from '../Slider/Slider'
import './OurAwardsAndRecognitions.css'

const OurAwardsAndRecognitions = () => {
    const info = {
        title1: "Our Achievements",
        title2: "Our Awards and Recognitions",
        describtion: "Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students.",
    }

const cards = [
    {
        img: "/assets/images/circle.svg",
        title: "Outstanding Early Childhood Education Award",
        description: "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
    },
    {
        img: "/assets/images/network.svg",
        title: "Innovative STEAM Education Award",
        description: "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.",
    },
    {
        img: "/assets/images/power.svg",
        title: "Environmental Stewardship Award",
        description: "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.",
    },
    {
        img: "/assets/images/Benefits-1.svg",
        title: "Holistic Learning Approach",
        description: "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development.",
    },
    {
        img: "/assets/images/Benefits-2.svg",
        title: "Experienced Educators",
        description: "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
    },
    {
        img: "/assets/images/Benefits-3.svg",
        title: "Nurturing Environment",
        description: "We prioritize safety and provide a warm and caring atmosphere for every child and provide a warm.",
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
    },
    {
        img: "/assets/images/circle.svg",
        title: "Excellence in Child Development Award",
        description: "Granted by the Global Childhood Foundation for outstanding contributions to child growth, development, and emotional well-being through innovative teaching methods.",
    },
    {
        img: "/assets/images/network.svg",
        title: "Leadership in Early Education Recognition",
        description: "Presented by the International Education Council in honor of our leadership role in shaping best practices and advancing the standards of early childhood education worldwide.",
    }
];


    return (
        <section className='our-awards-and-recognitions'>
            <HeadOfSection headerInfoes={info} />
            <Slider CardComponent={GeneralCard} cards={cards} visibleCount= {3} />
            <span>8 More Awards</span>
        </section>
    )
}

export default OurAwardsAndRecognitions
