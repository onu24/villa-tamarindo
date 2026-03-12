import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getVillaById, villas } from '../data/villas';
import AmenityGrid from '../components/AmenityGrid';
import TestimonialCard from '../components/TestimonialCard';
import VillaSpec from '../components/VillaSpec';
import { revealVariants, staggerContainer } from '../hooks/useScrollReveal';
import { ExternalLink } from 'lucide-react';
import './VillaDetail.css';

function OtherVillaCard({ villa }) {
  return (
    <Link to={`/villa/${villa.id}/`} className="other-villa-card">
      <div className="other-villa-img-wrap">
        <img src={villa.heroImage} alt={villa.name} loading="lazy" />
      </div>
      <div className="other-villa-info">
        <h3>{villa.name}</h3>
        <p>{villa.rooms} Rooms · {villa.guests} Guests · {villa.area}</p>
        <span className="other-villa-link">View Villa →</span>
      </div>
    </Link>
  );
}

function ContentSection({ section, index }) {
  const isReversed = section.layout === 'text-right';

  if (section.layout === 'grid' || section.layout === 'grid-3') {
    const [mainImg, ...rest] = section.images || [];
    return (
      <section className="villa-section Villa-detail-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="section-num">0{index + 1}</span>
            <h2>{section.title}</h2>
          </motion.div>
          
          <motion.p 
            className="section-body-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            {section.text}
          </motion.p>
          
          {section.highlight && (
            <motion.p 
              className="section-highlight"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
            >
              {section.highlight}
            </motion.p>
          )}

          <div className={`section-image-grid ${section.layout}`}>
            <motion.div 
              className="main-img"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={revealVariants}
            >
              <img src={mainImg} alt={section.title} loading="lazy" />
            </motion.div>
            {rest.map((img, i) => (
              <motion.div 
                key={i} 
                className="sub-img"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={revealVariants}
                transition={{ delay: i * 0.1 }}
              >
                <img src={img} alt={`${section.title} ${i + 2}`} loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`villa-section villa-two-col ${isReversed ? 'reversed' : ''}`}>
      <div className="container">
        <div className="two-col-inner">
          <motion.div 
            className="two-col-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="section-num">0{index + 1}</span>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
            {section.highlight && <p className="section-highlight">{section.highlight}</p>}
          </motion.div>
          <motion.div 
            className="two-col-img"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <img src={section.image} alt={section.title} loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function VillaDetail() {
  const { id } = useParams();
  const villa = getVillaById(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!villa) return <Navigate to="/" />;

  const otherVillas = (villa.otherVillas || []).map((vid) => villas[vid]).filter(Boolean);

  return (
    <div className="villa-detail-page">
      {/* Hero */}
      <section className="villa-hero">
        <div className="villa-hero-img">
          <img src={villa.heroImage} alt={villa.name} />
        </div>
        <VillaSpec villa={villa} />
      </section>

      {/* Content Sections */}
      {villa.sections.map((section, i) => (
        <ContentSection key={section.id} section={section} index={i} />
      ))}

      {/* Amenities */}
      <section className="villa-amenities section">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Included</span>
            <h2>Villa Amenities</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <AmenityGrid amenities={villa.amenities} />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="villa-testimonials section">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Reviews</span>
            <h2>What Our Guests Say</h2>
          </motion.div>
          <motion.div 
            className="testimonials-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {villa.testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Book CTA */}
      <section className="villa-book-cta">
        <div className="container">
          <motion.div 
            className="cta-inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Ready?</span>
            <h2>Experience {villa.name}</h2>
            <p>An unforgettable stay awaits in the heart of Costa Rica's Pacific coast.</p>
            <a href={villa.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Book Your Stay <ExternalLink size={14} style={{ marginLeft: 6 }} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Other Villas */}
      {otherVillas.length > 0 && (
        <section className="other-villas section">
          <div className="container">
            <div className="section-header-center">
              <span className="overline">Explore</span>
              <h2>Our Other Villas</h2>
            </div>
            <motion.div 
              className="other-villas-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={staggerContainer}
            >
              {otherVillas.map((v) => (
                <OtherVillaCard key={v.id} villa={v} />
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
