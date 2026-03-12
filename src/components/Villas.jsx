import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Villas.css';

const villas = [
    {
        id: 'noches',
        name: 'Noches',
        description: 'Your 650 sq m house comfortably accommodates up to 24 people, with 8 bedrooms and an incredible 18-meter pool.',
        image: '/img/villa_noches_1772915571075.png',
        link: '/villa/noches/'
    },
    {
        id: 'luma',
        name: 'Luma',
        description: 'Your 580 sq m house comfortably accommodates up to 20 people, with 7 bedrooms and a stunning infinity pool.',
        image: '/img/villa_luma_1772915589377.png',
        link: '/villa/luma/'
    },
    {
        id: 'aya',
        name: 'Aya',
        description: 'Your 540 sq m house comfortably accommodates up to 20 people, with 7 bedrooms and a serene plunge pool.',
        image: '/img/villa_aya_1772915758775.png',
        link: '/villa/aya/'
    }
];

function VillaCard({ villa, index }) {
    const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

    return (
        <div
            ref={ref}
            className={`villa-card reveal ${isVisible ? 'active' : ''}`}
            style={{ transitionDelay: `${index * 0.2}s` }}
        >
            <div className="villa-image-wrapper">
                <img src={villa.image} alt={`Villa ${villa.name}`} className="villa-image" />
                <div className="villa-overlay">
                    <Link to={villa.link} className="btn btn-light">Discover</Link>
                </div>
            </div>
            <div className="villa-info">
                <h3 className="villa-name">{villa.name}</h3>
                <p className="villa-desc">{villa.description}</p>
                <Link to={villa.link} className="villa-more-link">View Villa →</Link>
            </div>
        </div>
    );
}

export default function Villas() {
    const [headerRef, isHeaderVisible] = useScrollAnimation({ threshold: 0.5 });

    return (
        <section id="villas" className="section villas-section">
            <div className="container">
                <div
                    ref={headerRef}
                    className={`villas-header reveal ${isHeaderVisible ? 'active' : ''}`}
                >
                    <h2>The Collection</h2>
                    <p>Discover our exclusive luxury properties</p>
                </div>

                <div className="villas-grid">
                    {villas.map((villa, idx) => (
                        <VillaCard key={villa.id} villa={villa} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
