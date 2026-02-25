import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="app-footer">
            <div className="footer-container">

                <div className="footer-section">
                    {/* <h3 className="footer-logo">🎬 District Cinema</h3>   */}
                    <p className="footer-text">
                        Experience movies, dining & events in one premium destination.
                    </p>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/movies">Movies</Link></li>
                        <li><Link to="/dining">Dining</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Support</h4>
                    <ul>
                        <li>Help Center</li>
                        <li>Terms of Service</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

            </div>


        </footer>
    );
};

export default Footer;