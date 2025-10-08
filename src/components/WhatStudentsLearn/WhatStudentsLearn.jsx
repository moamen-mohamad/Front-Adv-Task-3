import HeadOfSection from "../HeadOfSection/HeadOfSection"
import WhatStudentsLearnCards from "../WhatStudentsLearnCards/WhatStudentsLearnCards"

const WhatStudentsLearn = () => {
    const info = {
        title1: "Our Features",
        title2: "What Students Learn",
        describtion: "At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include",
    }
    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <WhatStudentsLearnCards />
        </section>
    )
}

export default WhatStudentsLearn
