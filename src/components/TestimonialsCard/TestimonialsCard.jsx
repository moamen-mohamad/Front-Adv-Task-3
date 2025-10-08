import './TestimonialsCard.css';

const TestimonialsCard = ({ img, name, description }) => {
    const stars = Array(5).fill(null);

    return (
        <div className='testimonials-card'>
            <img className="personal-img" src={img} alt={name} />
            <div className="star-container">
                {stars.map((_, index) => (
                    <img key={index} src="/assets/images/star.svg" alt="star" />
                ))}
            </div>
            <h4>{name}</h4>
            <p>{description}</p>
        </div>
    );
};

export default TestimonialsCard;