import FAQCards from '../FAQCards/FAQCards';
import HeadOfSection from '../HeadOfSection/HeadOfSection';

const FAQ = () => {
    const info =
    {
        title1: "Solutions For The Doubts",
        title2: "Frequently Asked Questions",
        describtion: "Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education.",
    };
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <FAQCards />
        </section>
    )
}

export default FAQ