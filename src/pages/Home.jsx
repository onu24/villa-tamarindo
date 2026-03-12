import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Villas from '../components/Villas';
import Experiences from '../components/Experiences';
import TestimonialCard from '../components/TestimonialCard';
import FAQSection from '../components/FAQSection';
import ContactForm from '../components/ContactForm';
import { revealVariants, staggerContainer } from '../hooks/useScrollReveal';

const homeTestimonials = [
  { quote: "An absolute paradise. The villas are even more beautiful in person, and the service is unmatched.", name: "Sarah J.", location: "New York, USA", rating: 5 },
  { quote: "We've stayed at luxury resorts all over the world, but Villas Tamarindo offers a level of privacy and personalization that's hard to find.", name: "Marcus W.", location: "London, UK", rating: 5 },
  { quote: "The perfect balance of adventure and relaxation. Our concierge arranged everything from surfing to private dinners.", name: "Elena R.", location: "Madrid, Spain", rating: 5 }
];

const homeFaqs = [
  { q: "Where are the villas located?", a: "Our villas are located within the exclusive Hacienda Pinilla estate, just a short drive from the vibrant town of Tamarindo." },
  { q: "Is the estate secure?", a: "Yes, Hacienda Pinilla is a gated community with 24/7 security, ensuring total peace of mind for our guests." },
  { q: "What amenities are included?", a: "Each villa features a private pool, high-speed WiFi, daily housekeeping, and access to the Hacienda Pinilla Beach Club, golf course, and tennis courts." }
];

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Villas />
      <Experiences />

      {/* Testimonials */}
      <section className="section bg-cream-dark">
        <div className="container">
          <motion.div 
            className="section-header-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={revealVariants}
          >
            <span className="overline">Experiences</span>
            <h2>Guest Stories</h2>
          </motion.div>
          <motion.div 
            className="testimonials-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {homeTestimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Snippet */}
      <section className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <FAQSection faqs={homeFaqs} overline="Discovery" title="Common Enquiries" />
          </motion.div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="section bg-dark">
        <div className="container">
          <div className="contact-grid">
            <motion.div 
              className="contact-text-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
            >
              <span className="overline">Planning</span>
              <h2>Start Your Journey</h2>
              <p>Have questions or ready to book? Our concierge team is standing by to help you craft the perfect Costa Rican escape.</p>
            </motion.div>
            <motion.div 
              className="contact-form-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
