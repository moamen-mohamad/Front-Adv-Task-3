import { useState } from 'react';
import GallerySliderContainer from "../GallerySliderContainer/GallerySliderContainer";
import HeadOfSection from "../HeadOfSection/HeadOfSection";
import SliderFilter from "../SliderFilter/SliderFilter";
import './OurRoomsGallery.css';

const OurRoomsGallery = () => {

    const [activeFilter, setActiveFilter] = useState('all');
    const handleFilterChange = (filterKey) => {
        setActiveFilter(filterKey);
    };

    const info = {
        title1: "Our Gallery",
        title2: "Our Rooms Gallery",
        describtion: "Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.",
    }
    const classrooms = [
        { img: "/assets/images/classrooms-1.png" },
        { img: "/assets/images/classrooms-2.png" },
        { img: "/assets/images/classrooms-3.png" },
        { img: "/assets/images/classrooms-4.png" },
        { img: "/assets/images/classrooms-1.png" },
        { img: "/assets/images/classrooms-2.png" },
        { img: "/assets/images/classrooms-3.png" },
        { img: "/assets/images/classrooms-4.png" },
    ]
    const library = [
        { img: "/assets/images/library-1.png" },
        { img: "/assets/images/library-2.png" },
        { img: "/assets/images/library-3.png" },
        { img: "/assets/images/library-4.png" },
        { img: "/assets/images/library-1.png" },
        { img: "/assets/images/library-2.png" },
        { img: "/assets/images/library-3.png" },
        { img: "/assets/images/library-4.png" },
    ]
    const scienceLab = [
        { img: "/assets/images/scienceLab-1.png" },
        { img: "/assets/images/scienceLab-2.png" },
        { img: "/assets/images/scienceLab-3.png" },
        { img: "/assets/images/scienceLab-4.png" },
        { img: "/assets/images/scienceLab-1.png" },
        { img: "/assets/images/scienceLab-2.png" },
        { img: "/assets/images/scienceLab-3.png" },
        { img: "/assets/images/scienceLab-4.png" },
    ]
    const computerLab = [
        { img: "/assets/images/computerLab-1.png" },
        { img: "/assets/images/computerLab-2.png" },
        { img: "/assets/images/computerLab-3.png" },
        { img: "/assets/images/computerLab-4.png" },
        { img: "/assets/images/computerLab-1.png" },
        { img: "/assets/images/computerLab-2.png" },
        { img: "/assets/images/computerLab-3.png" },
        { img: "/assets/images/computerLab-4.png" },
    ]
    const gardenAndNatureArea = [
        { img: "/assets/images/gardenAndNatureArea-1.png" },
        { img: "/assets/images/gardenAndNatureArea-2.png" },
        { img: "/assets/images/gardenAndNatureArea-3.png" },
        { img: "/assets/images/gardenAndNatureArea-4.png" },
        { img: "/assets/images/gardenAndNatureArea-1.png" },
        { img: "/assets/images/gardenAndNatureArea-2.png" },
        { img: "/assets/images/gardenAndNatureArea-3.png" },
        { img: "/assets/images/gardenAndNatureArea-4.png" },
    ]
    const classroomsContent = {
        title: 'Classrooms',
        description: 'Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement.',
    }

    const libraryContent = {
        title: 'Library',
        description: "Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development.",
    }
    const scienceLabContent = {
        title: 'Science Lab',
        description: 'Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way.',
    }

    const computerLabContent = {
        title: 'Computer Lab',
        description: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills",
    }
    const gardenAndNatureAreaContent = {
        title: 'Garden and Nature Area',
        description: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment.",
    }

    const shouldShow = (key) => activeFilter === 'all' || activeFilter === key;


    return (
        <section>
            <HeadOfSection headerInfoes={info} />
            <SliderFilter
                onFilterChange={handleFilterChange}
                activeFilter={activeFilter}
            />
            <div className="gallery-container">

                {shouldShow('classrooms') && (
                    <GallerySliderContainer gallery={classrooms} sliderContent={classroomsContent} />
                )}

                {shouldShow('library') && (
                    <GallerySliderContainer gallery={library} sliderContent={libraryContent} />
                )}

                {shouldShow('scienceLab') && (
                    <GallerySliderContainer gallery={scienceLab} sliderContent={scienceLabContent} />
                )}

                {shouldShow('computerLab') && (
                    <GallerySliderContainer gallery={computerLab} sliderContent={computerLabContent} />
                )}

                {shouldShow('gardenAndNatureArea') && (
                    <GallerySliderContainer gallery={gardenAndNatureArea} sliderContent={gardenAndNatureAreaContent} />
                )}
            </div>
        </section>
    )
}

export default OurRoomsGallery;