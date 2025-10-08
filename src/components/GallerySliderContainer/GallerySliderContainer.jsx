import OurRoomsGalleryCard from '../OurRoomsGalleryCard/OurRoomsGalleryCard'
import Slider from '../Slider/Slider'
import './GallerySliderContainer.css'

const GallerySliderContainer = ({ gallery, sliderContent }) => {

    return (
        <div className="gallery-slider-container">
            <Slider CardComponent={OurRoomsGalleryCard} cards={gallery} visibleCount={4} />
            <h3>{sliderContent.title}</h3>
            <p>{sliderContent.description}</p>
        </div>
    )
}

export default GallerySliderContainer
