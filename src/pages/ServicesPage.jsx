import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { services, additionalServices, packages } from '../data/services';
import { Shirt, Baby, PawPrint, Shield, Wifi, Wrench, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { revealVariants, staggerContainer } from '../hooks/useScrollReveal';
import './ServicesPage.css';

const extraIconMap = { Shirt, Baby, PawPrint, Shield, Wifi, Wrench };

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="svc-hero">
        <div className="svc-hero-bg">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80" alt="Luxury Services" />
        </div>
        <div className="svc-hero-overlay" />
        <motion.div 
          className="container svc-hero-content"
          initial="hidden"
          animate="visible"
          variants={revealVariants}
        >
          <span className="overline">Five-Star Treatment</span>
          <h1>Concierge Services<br />&amp; Amenities</h1>
          <p>Every detail attended to, every wish anticipated.</p>
        </motion.div>
      </section>

      {/* Main Services */}
      <section className="main-services section">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Our Offerings</span>
            <h2>Personalised Services</h2>
            <p className="section-subtitle">Tailored experiences delivered with discretion and excellence.</p>
          </motion.div>
          <motion.div 
            className="services-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {services.map((svc) => (
              <motion.article
                key={svc.id}
                className={`svc-card ${activeService === svc.id ? 'expanded' : ''}`}
                style={{ '--svc-accent': svc.color }}
                variants={revealVariants}
              >
                <div className="svc-card-img">
                  <img src={svc.image} alt={svc.name} loading="lazy" />
                </div>
                <div className="svc-card-body">
                  <p className="svc-tagline">{svc.tagline}</p>
                  <h3>{svc.name}</h3>
                  <ul className="svc-features">
                    {svc.features.map((f, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <AnimatePresence>
                    {activeService === svc.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="svc-description-wrap"
                      >
                        <p className="svc-description">{svc.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <button
                    className="svc-expand-btn"
                    onClick={() => setActiveService(activeService === svc.id ? null : svc.id)}
                  >
                    {activeService === svc.id ? (
                      <>Show Less <ChevronUp size={14} style={{ marginLeft: 6 }} /></>
                    ) : (
                      <>{svc.buttonText} <ChevronDown size={14} style={{ marginLeft: 6 }} /></>
                    )}
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="additional-services section">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Also Available</span>
            <h2>Additional Services</h2>
          </motion.div>
          <motion.div 
            className="add-services-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {additionalServices.map((svc, i) => {
              const Icon = extraIconMap[svc.icon] || Wifi;
              return (
                <motion.div key={i} className="add-svc-item" variants={revealVariants}>
                  <div className="add-svc-icon"><Icon size={22} /></div>
                  <div>
                    <h4>{svc.name}</h4>
                    <p>{svc.description}</p>
                    <span className="add-svc-availability">{svc.availability}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="packages-section section">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Value</span>
            <h2>Service Packages</h2>
            <p className="section-subtitle">Choose a package that enhances your stay.</p>
          </motion.div>
          <motion.div 
            className="packages-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {packages.map((pkg, i) => (
              <motion.div key={i} className={`pkg-card ${pkg.highlighted ? 'highlighted' : ''}`} variants={revealVariants}>
                {pkg.highlighted && <div className="pkg-badge">Most Popular</div>}
                <div className="pkg-header">
                  <h3>{pkg.name}</h3>
                  <div className="pkg-price">{pkg.price}</div>
                </div>
                <p className="pkg-desc">{pkg.description}</p>
                <ul className="pkg-features">
                  {pkg.features.map((f, j) => (
                    <li key={j}><CheckCircle2 size={14} />{f}</li>
                  ))}
                </ul>
                <Link to="/contact/" className={`btn ${pkg.highlighted ? 'btn-pkg-highlight' : ''}`}>
                  {pkg.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="svc-cta">
        <div className="container">
          <motion.div 
            className="svc-cta-inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <h2>Custom Packages Available</h2>
            <p>Tell us exactly what you need and we will design the perfect service package for your stay.</p>
            <Link to="/contact/" className="btn btn-light">Contact Our Concierge Team</Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
