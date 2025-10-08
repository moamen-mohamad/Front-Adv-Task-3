import './HeadOfSection.css'

const HeadOfSection = ({ headerInfoes }) => {
    return (
        <div className='HeadOfSection'>
            <h3>{headerInfoes.title1}</h3>
            <h2>{headerInfoes.title2}</h2>
            <p>{headerInfoes.describtion}</p>
        </div>
    )
}

export default HeadOfSection
