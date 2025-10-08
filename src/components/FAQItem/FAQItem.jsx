import { useState } from 'react';
import './FAQItem.css';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`faq-item ${isOpen ? 'open' : ''}`}>
            <div className="faq-question" onClick={toggleAccordion}>
                <h3>{question}</h3>
                <span className="icon">{isOpen ? '-' : '+'}</span>
            </div>
            <div className="faq-answer-container">
                <p className="faq-answer">{answer}</p>
            </div>
        </div>
    );
};

export default FAQItem;