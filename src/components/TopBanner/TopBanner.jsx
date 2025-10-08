import './TopBanner.css'

const TopBanner = () => {
    return (
        <div className='top-banner'>
            <div className="left-abstract-design">
                <div className="square-left-1"></div>
                <div className="square-left-2"></div>
                <div className="square-left-3"></div>
                <div className="square-left-4"></div>
                <div className="square-left-5"></div>
                <div className="square-left-6"></div>

            </div>
            <p>Admission is Open, Grab your seat now</p>
            <img src="/assets/images/arrow.svg" alt="arrow" className='arrow' />
            <img src="/assets/images/circle-1.svg" alt="circle" className='circle-left' />
            <img src="/assets/images/circle-2.svg" alt="circle" className='circle-right' />
            <div className="right-abstract-design">
                <div className="square-right-1"></div>
                <div className="square-right-2"></div>
                <div className="square-right-3"></div>
                <div className="square-right-4"></div>
                <div className="square-right-5"></div>
                <div className="square-right-6"></div>
            </div>
        </div >
    )
}

export default TopBanner
