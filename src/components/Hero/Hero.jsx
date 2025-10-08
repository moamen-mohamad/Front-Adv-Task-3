import './Hero.css'

const Hero = () => {
    return (
        <div className='hero'>
            <div className="hero-img">
                <img src="/assets/images/hero.png" alt="Children interesting in learning" className='hero-img-static' />
                <img src="/assets/images/heroEffect.png" alt="Effect" className='effect' />
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
                <div className="circle circle-3"></div>
                <div className="circle circle-4"></div>
            </div>
            <div className="content">
                <h1>Welcome to Little Learners Academy</h1>
                <h2>Where Young Minds Blossom and <span>Dreams Take Flight.</span> </h2>
                <p>Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!</p>
                <div className="statistics">
                    <div>
                        <span>+7000</span>
                        <p>Students Passed Out</p>
                    </div>
                    <div>
                        <span>+37</span>
                        <p>Awards & Recognitions</p>
                    </div>
                    <div>
                        <span>+15</span>
                        <p>Experience Educators</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero

