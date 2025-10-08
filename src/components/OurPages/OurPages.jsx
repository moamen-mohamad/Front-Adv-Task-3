import HeadOfSection from "../HeadOfSection/HeadOfSection";
import OurPagesCards from "../OurPagesCards/OurPagesCards";

const OurPages = () => {
    const info =
    {
        title1: "Explore More",
        title2: "Navigate through our Pages",
        describtion: "Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school",
    }
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <OurPagesCards />
        </section>
    )
}

export default OurPages
