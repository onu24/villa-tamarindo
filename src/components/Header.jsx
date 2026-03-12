import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Header.css';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const close = () => setIsMenuOpen(false);

    return (
        <header className={`header ${isScrolled ? 'scrolled glass' : ''}`}>
            <div className="header-container container">
                <Link to="/" className="logo" onClick={close}>
                    VILLAS TAMARINDO
                </Link>

                <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <NavLink to="/" end onClick={close}>Home</NavLink>
                    <NavLink to="/experiences/" onClick={close}>Experiences</NavLink>
                    <NavLink to="/services/" onClick={close}>Services</NavLink>
                    <NavLink to="/contact/" onClick={close}>Contact</NavLink>
                    <Link to="/contact/" className="btn btn-header" onClick={close}>Book Now</Link>
                </nav>

                <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
}
