import Container from '../../components/Container/Container'
import HeadOfPage from '../../components/HeadOfPage/HeadOfPage'
import OurFeatures from '../../components/OurFeatures/OurFeatures'
import OurRoomsGallery from '../../components/OurRoomsGallery/OurRoomsGallery'
import WhatStudentsLearn from '../../components/WhatStudentsLearn/WhatStudentsLearn'

const Academics = () => {
    const info = {
        highlight: "Academics",
        title: "Nurturing Young Minds for Success",
        description: "Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration.",
    }
    return (
        <>
            <HeadOfPage headContent={info} />
            <Container>
                <OurFeatures />
                <WhatStudentsLearn />
                <OurRoomsGallery />
            </Container>
        </>
    )
}

export default Academics
