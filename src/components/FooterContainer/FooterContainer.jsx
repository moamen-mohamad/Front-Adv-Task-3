import './FooterContainer.css'

const FooterContainer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-section-1">
                <div className="footer-intro">
                        <img className='logo' src="/assets/images/full-logo.svg" alt="logo" />
                    <p>We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p>
                    <div className="contact-info">
                        <ul>
                            <li><img src="/assets/images/email.svg" alt="" /><a href="mailto:hello@littlelearners.com">hello@littlelearners.com</a></li>
                            <li><img src="/assets/images/phone.svg" alt="" /><a href="tel:+9191813232309">+91 91813 23 2309</a></li>
                            <li><img src="/assets/images/addres.svg" alt="" /><a href="#">Somewhere in the World</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Home</h4>
                    <ul>
                        <li><a href="#">Features</a></li>
                        <li><a href="#">Our Testimonials</a></li>
                        <li><a href="#">FAQ</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>About Us</h4>
                    <ul>
                        <li><a href="#">Our Mission</a></li>
                        <li><a href="#">Our Vission</a></li>
                        <li><a href="#">Awards and Recognitions</a></li>
                        <li><a href="#">History</a></li>
                        <li><a href="#">Teachers</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Academics</h4>
                    <ul>
                        <li><a href="#">Special Features</a></li>
                        <li><a href="#">Gallery</a></li>
                    </ul>
                </div>


                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <ul>
                        <li><a href="#">Information</a></li>
                        <li><a href="#">Map & Direction</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-section-2">
                <ul>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Cookie Policy</a></li>
                </ul>
                <div className="socila-media">
                    <img src="/assets/images/facebook.svg" alt="facebook" />
                    <img src="/assets/images/tweeter.svg" alt="tweeter" />
                    <img src="/assets/images/linkedin.svg" alt="linkedin" />
                </div>
            </div>
            <div className="footer-section-3"><p>Copyright © [2023] Little Learners Academy. All rights reserved.</p></div>
        </footer>
    );
};

export default FooterContainer
