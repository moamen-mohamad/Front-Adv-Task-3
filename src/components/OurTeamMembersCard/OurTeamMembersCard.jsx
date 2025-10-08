import './OurTeamMembersCard.css'

const OurTeamMembersCard = ({ img, name, qualification, description }) => {
    return (
        <div className='our-team-members-card'>
            <div className="head-card">
                <div className="team-member">
                    <img src={img} alt={name} />
                    <h3>{name}</h3>
                </div>
                <div className='email-card'>
                    <img src="/assets/images/email-2.svg" alt="email"/>
                </div>
            </div>
            <div className="card-content">
                <h4>Qualification: {qualification}</h4>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default OurTeamMembersCard
