import "./GeneralCard.css"

const GeneralCard = ({ img, title, description }) => (
    <div className='general-card'>
        <img src={img} alt={title} />
        <h4>{title}</h4>
        <p>{description}</p>
    </div>
);
export default GeneralCard