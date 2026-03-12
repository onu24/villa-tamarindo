import { useEffect, useState } from 'react';
import './Hero.css';

export default function Hero() {
    const [offsetY, setOffsetY] = useState(0);

    const handleScroll = () => {
        setOffsetY(window.pageYOffset);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero">
            <div
                className="hero-background"
                style={{ transform: `translateY(${offsetY * 0.5}px)` }}
            >
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content container">
                <h1 className="hero-title reveal active" style={{ transitionDelay: '0.2s' }}>
                    Luxury villas rental<br />in Tamarindo, Costa Rica
                </h1>
                <p className="hero-subtitle reveal active" style={{ transitionDelay: '0.4s' }}>
                    Nestled within the heart of Hacienda Pinilla private community, bordered by pristine beaches and untouched natural landscapes, our villas offer complete tranquility and endless activities possibilities.
                </p>
                <div className="reveal active" style={{ transitionDelay: '0.6s' }}>
                    <a href="#villas" className="btn btn-light">Discover our Villas</a>
                </div>
            </div>
        </section>
    );
}
