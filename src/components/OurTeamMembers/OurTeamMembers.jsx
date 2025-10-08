import HeadOfSection from "../HeadOfSection/HeadOfSection"
import OurTeamMembersCards from "../OurTeamMembersCards/OurTeamMembersCards";

const OurTeamMembers = () => {
    const info =
    {
        title1: "Our Teachers With Experties",
        title2: "Our Team Members",
        describtion: "At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning.",
    };
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <OurTeamMembersCards />
        </section>
    )
}

export default OurTeamMembers
