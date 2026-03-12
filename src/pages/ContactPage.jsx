import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, MessageSquare } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import FAQSection from '../components/FAQSection';
import { revealVariants } from '../hooks/useScrollReveal';
import './ContactPage.css';

const faqs = [
  { q: 'What is the minimum stay?', a: 'We require a minimum stay of 5 nights during low season and 7 nights during high season and holiday periods.' },
  { q: 'Are pets allowed?', a: 'Pets are welcome at our villas with advance notice. A pet fee of $150 applies per stay. Please inform us of any pets when booking.' },
  { q: 'What is your cancellation policy?', a: 'Cancellations made 60+ days before check-in receive a full refund. Cancellations 30–60 days receive a 50% refund. Cancellations within 30 days are non-refundable.' },
  { q: 'Do you provide airport transfers?', a: 'Yes, we offer private airport transfer services from Liberia International Airport (LIR). Transfers must be pre-arranged through our concierge team.' },
  { q: 'Can you arrange special events?', a: 'Absolutely. We specialise in private events including weddings, corporate retreats, milestone celebrations, and film or photography shoots. Contact us for a tailored proposal.' },
  { q: 'Is WiFi available?', a: 'All villas are equipped with high-speed fibre WiFi capable of supporting multiple devices simultaneously, including video streaming and remote work.' },
];

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img src="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1600&q=80" alt="Tamarindo" />
        </div>
        <div className="contact-hero-overlay" />
        <motion.div 
          className="container contact-hero-content"
          initial="hidden"
          animate="visible"
          variants={revealVariants}
        >
          <span className="overline">Reach Out</span>
          <h1>Get in Touch</h1>
          <p>We're here to help plan your dream Costa Rica getaway.</p>
        </motion.div>
      </section>

      {/* Contact Grid */}
      <section className="contact-main section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <motion.div 
              className="contact-form-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealVariants}
            >
              <h2>Send Us a Message</h2>
              <ContactForm />
            </motion.div>

            {/* Info */}
            <motion.div 
              className="contact-info-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealVariants}
            >
              <h2>Contact Information</h2>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon"><MapPin size={20} /></div>
                  <div>
                    <h4>Address</h4>
                    <p>Hacienda Pinilla, Tamarindo<br />Guanacaste, Costa Rica</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Mail size={20} /></div>
                  <div>
                    <h4>Email</h4>
                    <p><a href="mailto:info@villastamarindo.com">info@villastamarindo.com</a></p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Phone size={20} /></div>
                  <div>
                    <h4>Phone / WhatsApp</h4>
                    <p>+506 2653 0000</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Clock size={20} /></div>
                  <div>
                    <h4>Response Time</h4>
                    <p>We typically respond within 24 hours.<br />Available 24/7 for urgent enquiries.</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-icon"><MessageSquare size={20} /></div>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>Available for quick questions and bookings.</p>
                    <a href="https://wa.me/50626530000" target="_blank" rel="noopener noreferrer" className="btn contact-wa-btn">
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="contact-map">
        <iframe
          title="Villa Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15706.73!2d-85.8363!3d10.2991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f9e5050c9f99e53%3A0x0!2sHacienda+Pinilla%2C+Santa+Cruz!5e0!3m2!1sen!2scr!4v1610000000000!5m2!1sen!2scr"
          width="100%"
          height="400"
          style={{ border: 0, display: 'block' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* FAQ */}
      <section className="contact-faq section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <FAQSection faqs={faqs} />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
