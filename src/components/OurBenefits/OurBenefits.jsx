import HeadOfSection from '../HeadOfSection/HeadOfSection'
import OurBenefitsCards from '../OurBenefitsCards/OurBenefitsCards';

const OurBenefits = () => {
    const info =
    {
        title1: "Children Deserve Bright Future",
        title2: "Our Benefits",
        describtion: "With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future.",
    };
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <OurBenefitsCards />
        </section>
    )
}

export default OurBenefits
