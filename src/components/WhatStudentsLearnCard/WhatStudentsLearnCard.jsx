import './WhatStudentsLearnCard.css'

const WhatStudentsLearnCard = ({ img, title, description }) => {
    return (
        <div className='what-students-learn-card'>
            <div className='rectangle'></div>
            <img src={img} alt={title} />
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default WhatStudentsLearnCard
