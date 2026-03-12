import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { experiences } from '../data/experiences';
import { Waves, TreePine, Umbrella, ChefHat, Sparkles, Camera, Fish, Sailboat } from 'lucide-react';
import { revealVariants, staggerContainer } from '../hooks/useScrollReveal';
import './ExperiencesPage.css';

const iconMap = { Waves, TreePine, Umbrella, ChefHat, Sparkles, Camera, Fish, Sailboat };

function ExperienceCard({ exp, index }) {
  const Icon = iconMap[exp.icon] || Waves;
  return (
    <motion.article 
      className="exp-card"
      variants={revealVariants}
    >
      <div className="exp-card-img">
        <img src={exp.image} alt={exp.name} loading="lazy" />
        <div className="exp-card-overlay">
          <span className="exp-category">{exp.category}</span>
        </div>
      </div>
      <div className="exp-card-body">
        <div className="exp-icon"><Icon size={22} /></div>
        <h3>{exp.name}</h3>
        <p>{exp.description}</p>
        <Link to="/contact/" className="exp-card-btn">{exp.buttonText} →</Link>
      </div>
    </motion.article>
  );
}

export default function ExperiencesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="experiences-page">
      {/* Hero */}
      <section className="exp-hero">
        <div className="exp-hero-bg">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80" alt="Costa Rica" />
        </div>
        <div className="exp-hero-overlay" />
        <motion.div 
          className="container exp-hero-content"
          initial="hidden"
          animate="visible"
          variants={revealVariants}
        >
          <span className="overline">Discover</span>
          <h1>Unforgettable Experiences<br />in Costa Rica</h1>
          <p>Discover the perfect activities and adventures that await you in Tamarindo.</p>
        </motion.div>
      </section>

      {/* Intro */}
      <section className="exp-intro section">
        <div className="container">
          <div className="exp-intro-inner">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
            >
              <span className="overline">Pura Vida</span>
              <h2>Adventure Meets Serenity</h2>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
            >
              <p>From exhilarating surf sessions to tranquil jungle hikes and candlelit private dinners on the beach — Tamarindo offers an extraordinary palette of experiences. Our concierge team is available around the clock to arrange any activity you desire, crafting a bespoke itinerary that matches your vision of the perfect stay.</p>
              <Link to="/contact/" className="btn">Plan Your Itinerary</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="exp-grid-section section">
        <div className="container">
          <motion.div 
            className="exp-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="exp-cta">
        <div className="exp-cta-bg">
          <img src="https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=1600&q=80" alt="Sunset" />
        </div>
        <div className="exp-cta-overlay" />
        <motion.div 
          className="container exp-cta-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={revealVariants}
        >
          <span className="overline">Let's Plan</span>
          <h2>Ready to Build Your Perfect Itinerary?</h2>
          <p>Tell us your dream experience and our team will make it happen.</p>
          <Link to="/contact/" className="btn btn-light">Contact Our Concierge</Link>
        </motion.div>
      </section>
    </div>
  );
}
