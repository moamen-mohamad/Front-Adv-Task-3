import HeadOfSection from '../HeadOfSection/HeadOfSection'
import OurMissionVisionsCards from '../OurMission&VisionsCards/OurMission&VisionsCards'
import './OurMissionVisions.css'

const OurMissionVisions = () => {
    const info =
    {
        title1: "Mission & Visions",
        title2: "Our Mission & Visions",
        describtion: "We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth.",
    }
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <OurMissionVisionsCards />
        </section>
    )
}

export default OurMissionVisions
