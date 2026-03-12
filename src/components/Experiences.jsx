import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Experiences.css';

export default function Experiences() {
    const [ref1, isVisible1] = useScrollAnimation({ threshold: 0.3 });
    const [refInvert, isVisibleInvert] = useScrollAnimation({ threshold: 0.3 });

    return (
        <>
            <section id="experiences" className="section experiences-section">
                <div className="container">
                    <div className="split-layout">
                        <div
                            ref={ref1}
                            className={`split-content reveal ${isVisible1 ? 'active' : ''}`}
                        >
                            <h2>Between Costa Rica's natural beauty and a myriad of activities, adventure awaits</h2>
                            <a href="#activities" className="btn btn-outline">Discover the experiences</a>
                        </div>
                        <div
                            className={`split-image-container reveal ${isVisible1 ? 'active' : ''}`}
                            style={{ transitionDelay: '0.3s' }}
                        >
                            <img src="/img/villa_luma_1772915589377.png" alt="Experiences" className="split-image" />
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" className="section services-section">
                <div className="container">
                    <div className="split-layout inverted">
                        <div
                            ref={refInvert}
                            className={`split-content reveal ${isVisibleInvert ? 'active' : ''}`}
                            style={{ transitionDelay: '0.3s' }}
                        >
                            <h2>Sit-back and relax, we take care of everything.</h2>
                            <p className="services-subtitle">
                                From included concierge services to on-demand private chefs, experience five-star treatment for an unforgettable stay.
                            </p>
                            <a href="#services-detail" className="btn btn-outline">Discover our services</a>
                        </div>
                        <div
                            className={`split-image-container reveal ${isVisibleInvert ? 'active' : ''}`}
                        >
                            <img src="/img/villa_aya_1772915758775.png" alt="Services" className="split-image" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
