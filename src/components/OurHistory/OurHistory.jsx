import HeadOfSection from '../HeadOfSection/HeadOfSection'
import TimeLine from '../TimeLine/TimeLine';
import './OurHistory.css'

const OurHistory = () => {
    const info =
    {
        title1: "Our Progressive Journey",
        title2: "Our History",
        describtion: "Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment",
    };
    return (
        <section>
            <>
                <HeadOfSection headerInfoes={info} />
                <TimeLine />
            </>
        </section>
    )
}

export default OurHistory
