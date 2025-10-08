import HeadOfSection from '../HeadOfSection/HeadOfSection'
import OurFeaturesCards from '../OurFeaturesCards/OurFeaturesCards'
import './OurFeatures'

const OurFeatures = () => {
    const info = {
        title1: "Our Features",
        title2: "Our Special Features",
        describtion: "Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!",
    }
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <OurFeaturesCards />
        </section>
    )
}

export default OurFeatures
