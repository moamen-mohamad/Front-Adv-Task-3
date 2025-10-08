import AdmissionProcessCards from '../AdmissionProcessCards/AdmissionProcessCards';
import HeadOfSection from '../HeadOfSection/HeadOfSection'
import './AdmissionProcess.css'

const AdmissionProcess = () => {
    const info =
    {
        title1: "Process",
        title2: "Admission Process",
        describtion: "Embark on a remarkable educational journey with us! Our Admission and Enrollment process is the gateway to providing your child with an exceptional learning experience at our kindergarten school",
    };
    return (
        <section className='admission-process'>
            <HeadOfSection headerInfoes={info} />
            <AdmissionProcessCards />
        </section>
    )
}

export default AdmissionProcess
