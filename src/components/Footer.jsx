import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Send } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
    };

    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container">
                    <div className="footer-newsletter">
                        <div className="newsletter-text">
                            <h3>Join the Collection</h3>
                            <p>Subscribe for exclusive offers and Costa Rica travel inspiration.</p>
                        </div>
                        <form className="newsletter-form" onSubmit={handleSubmit}>
                            <input type="email" placeholder="Your email address" required />
                            <button type="submit" className="newsletter-btn">
                                <span>Subscribe</span>
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="container footer-main">
                <div className="footer-brand">
                    <h2 className="footer-logo">VILLAS TAMARINDO</h2>
                    <p className="footer-tagline">Begin your dream getaway in paradise.</p>
                    <div className="footer-social">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={20} /></a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><Youtube size={20} /></a>
                    </div>
                </div>

                <div className="footer-links-grid">
                    <div className="footer-col">
                        <h4>The Villas</h4>
                        <ul>
                            <li><Link to="/villa/noches/">Villa Noches</Link></li>
                            <li><Link to="/villa/luma/">Villa Luma</Link></li>
                            <li><Link to="/villa/aya/">Villa Aya</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link to="/experiences/">Experiences</Link></li>
                            <li><Link to="/services/">Services</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Information</h4>
                        <ul>
                            <li><Link to="/contact/">Contact Us</Link></li>
                            <li><Link to="/legals/">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Location</h4>
                        <p className="footer-addr">
                            Hacienda Pinilla<br />
                            Tamarindo, Guanacaste<br />
                            Costa Rica
                        </p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-inner">
                    <p>&copy; {new Date().getFullYear()} Villas Tamarindo. All rights reserved.</p>
                    <div className="footer-legal-links">
                        <Link to="/legals/">Privacy Policy</Link>
                        <span className="divider">|</span>
                        <div className="lang-switcher">
                            <span className="active">EN</span>
                            <span>FR</span>
                            <span>ES</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
