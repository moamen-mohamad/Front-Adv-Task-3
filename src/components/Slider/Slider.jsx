import { useState } from 'react';
import './Slider.css';

const Slider = ({ CardComponent, cards, visibleCount }) => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const handleNext = () => {
        console.log("2");

        if (currentIndex < cards.length - visibleCount) {
            setCurrentIndex(prevIndex => prevIndex + 1);
        } else {
            setCurrentIndex(0);
        }
    };


    const handlePrev = () => {
        console.log("1");

        if (currentIndex > 0) {
            setCurrentIndex(prevIndex => prevIndex - 1);
        } else {
            setCurrentIndex(cards.length - visibleCount);
        }
    };

    const visibleCards = cards.slice(currentIndex, currentIndex + visibleCount);

    return (
        <div className='slider-container'>
            <button className='left-arrow' onClick={handlePrev}>
                <img src="/assets/images/sliderArrow.svg" alt="Previous" />
            </button>

            <div className='cards-wrapper'>
                {visibleCards.map((card, index) => (
                    <CardComponent key={index} {...card} />
                ))}
            </div>

            <button className='right-arrow' onClick={handleNext}>
                <img src="/assets/images/sliderArrow.svg" alt="Next" />
            </button>
        </div>
    );
};

export default Slider;