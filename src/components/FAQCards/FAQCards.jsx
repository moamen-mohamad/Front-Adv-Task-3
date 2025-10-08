import './FAQCards.css'
import FAQItem from '../FAQItem/FAQItem'

const FAQCards = () => {
    const faqs = [
        {
            question: "What are the school hours at Little Learners Academy?",
            answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."
        },
        {
            question: "Is there a uniform policy for students?",
            answer: "While uniforms are not mandatory, we recommend comfortable and practical clothing that allows for easy movement and creative play. We suggest dressing children in layers to accommodate different temperatures."
        },
        {
            question: "What extracurricular activities are available for students?",
            answer: "Our students can participate in a variety of enriching extracurricular activities, including creative arts, music and movement, and nature exploration."
        },
        {
            question: "What is the teacher-to-student ratio at Little Learners Academy?",
            answer: "We maintain a low teacher-to-student ratio to ensure each child receives personalized attention and support. Our ratios exceed state guidelines, allowing for a more focused and nurturing environment."
        },
        {
            question: "How do you handle food allergies and dietary restrictions?",
            answer: "We take all food allergies and dietary restrictions very seriously. We have a strict nut-free policy and work closely with parents to accommodate specific needs, ensuring all meals and snacks are safe for every child."
        },
        {
            question: "How do you handle discipline and behavior management?",
            answer: "We use a positive reinforcement approach to behavior management, focusing on guidance and redirection. Our goal is to teach children to express their feelings and resolve conflicts in a constructive manner, promoting a respectful and caring classroom community."
        },
        {
            question: "How do I apply for admission to Little Learners Academy?",
            answer: "To apply, please visit our website's 'Admissions' page. You can fill out the online application form and schedule a tour to meet our staff and see our facilities. We look forward to welcoming you!"
        },
        {
            question: "What is your policy on sick children?",
            answer: "For the health and safety of all our students and staff, children with a fever, vomiting, or other contagious symptoms must stay home. Please refer to our parent handbook for our full sick policy."
        },
    ]
    return (
        <div className='FAQCards'>
            {faqs.map((faq, index) => (
                <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                />
            ))}
        </div>
    )
}

export default FAQCards
