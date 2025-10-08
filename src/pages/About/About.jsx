import Container from '../../components/Container/Container'
import HeadOfPage from '../../components/HeadOfPage/HeadOfPage'
import OurAwardsAndRecognitions from '../../components/OurAwardsAndRecognitions/OurAwardsAndRecognitions'
import OurHistory from '../../components/OurHistory/OurHistory'
import OurMissionVisions from '../../components/OurMission&Visions/OurMissionVisions'
import OurTeamMembers from '../../components/OurTeamMembers/OurTeamMembers'

const About = () => {
    const headPageInfo = {
        highlight: "Overview",
        title: "Welcome to Little Learners Academy",
        description: "A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential.",
    }

    return (
        <>
            <HeadOfPage headContent={headPageInfo} />
            <Container>
                <OurMissionVisions />
                <OurAwardsAndRecognitions />
                <OurHistory />
                <OurTeamMembers />
            </Container>
        </>
    )
}

export default About
