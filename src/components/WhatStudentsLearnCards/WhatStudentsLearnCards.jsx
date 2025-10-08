import WhatStudentsLearnCard from '../WhatStudentsLearnCard/WhatStudentsLearnCard'
import './WhatStudentsLearnCards.css'

const WhatStudentsLearnCards = () => {
    const LearnCards = [
        {
            img: "/assets/images/student-learn-1.png",
            title: "Language Arts",
            description: "Reading, writing, storytelling, and communication skills."
        },
        {
            img: "/assets/images/student-learn-2.png",
            title: "Mathematics",
            description: "Number sense, basic operations, problem-solving, and logic."
        },
        {
            img: "/assets/images/student-learn-3.png",
            title: "Science",
            description: "Exploring the natural world through hands-on experiments and investigations."
        },
        {
            img: "/assets/images/student-learn-4.png",
            title: "Social Studies",
            description: "Cultivating an understanding of diverse cultures and communities."
        },
        {
            img: "/assets/images/student-learn-5.png",
            title: "Arts and Crafts",
            description: "Encouraging creativity through various art forms and crafts."
        },
        {
            img: "/assets/images/student-learn-6.png",
            title: "Physical Education",
            description: "Promoting physical fitness, coordination, and teamwork."
        }
    ]
    return (
        <div className='learn-cards-container'>
            {LearnCards.map((card, index) => (
                <WhatStudentsLearnCard
                    key={index}
                    img={card.img}
                    title={card.title}
                    description={card.description}
                />
            ))}
        </div>
    )
}

export default WhatStudentsLearnCards
