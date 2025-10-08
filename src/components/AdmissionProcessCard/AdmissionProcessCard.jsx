import './AdmissionProcessCard.css'

const AdmissionProcessCard = ({ number, title, description }) => {
    return (
        <div className='admission-process-card'>
            <span>{number}</span>
            <div className="circle-with-line">
                <div className="circle"></div>
                <div className="line">
                    <div className="black-line"></div>
                </div>
            </div>
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default AdmissionProcessCard
