import './OurMissionVisionsCards.css'

const OurMissionVisionsCards = () => {
    const info = [{
        title: "Mission",
        image: "/assets/images/mountant.svg",
        description: "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey."
    },
    {
        title: "Vision",
        image: "/assets/images/telescope.svg",
        description: "Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.",
    }
    ]
    return (
        <div className='our-mission-visions'>
            {info.map((card, index) => (
                <div className='card' key={index}>
                    <div>
                        <h2>{card.title}</h2>
                        <img src={card.image} alt={card.title} />
                    </div>
                    <p>{card.description}</p>
                </div>
            ))}
        </div>
    )
}

export default OurMissionVisionsCards
