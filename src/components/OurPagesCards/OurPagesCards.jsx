import { Link } from 'react-router-dom';
import './OurPagesCards.css'

const OurPagesCards = () => {
    const cards = [
        {
            title: "About Us",
            describtion: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
            path: "/about"
        },
        {
            title: "Academics",
            describtion: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
            path: "/academics"
        },
        {
            title: "Student Life",
            describtion: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
            path: "/student-life"
        },
        {
            title: "Admissions",
            describtion: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
            path: "/admissions"
        },
    ]

    return (
        <div className='our-pages-cards'>
            {cards.map((card, index) => (
                <div className='our-pages-card' key={index}>
                    <div className="content">
                        <h3>{card.title}</h3>
                        <div className='lines'>
                            <div className="circle circle-1"></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="line-orange"><div className="line-black"></div></div>
                            <div className="circle circle-2"></div>
                        </div>
                        <p>{card.describtion}</p>
                    </div>

                    <Link to={card.path} className='learn-more-button'> 
                        Learn More <img src="/assets/images/arrow.svg" alt="arrow" />
                    </Link>
                </div>
            ))}
        </div >
    )
}

export default OurPagesCards