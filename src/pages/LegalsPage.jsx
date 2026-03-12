import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { revealVariants } from '../hooks/useScrollReveal';
import './LegalsPage.css';

const sections = [
  {
    id: 'terms',
    label: 'Terms & Conditions',
    content: [
      {
        title: '1. Booking & Reservation Policy',
        body: 'All reservations are subject to availability and are only confirmed upon receipt of the required deposit. Booking confirmation will be provided via email. Villas Tamarindo reserves the right to refuse any booking at its discretion.',
      },
      {
        title: '2. Payment Terms',
        body: 'A deposit of 50% of the total rental fee is required at the time of booking. The remaining balance is due 60 days prior to the check-in date. Payments may be made via bank transfer or credit card. All prices are quoted in USD.',
      },
      {
        title: '3. Cancellation Policy',
        body: 'Cancellations made 60 or more days before check-in receive a full refund of the deposit. Cancellations made between 30 and 60 days before check-in receive a 50% refund. Cancellations made within 30 days of check-in are non-refundable. Villas Tamarindo strongly recommends purchasing comprehensive travel insurance.',
      },
      {
        title: '4. House Rules',
        body: 'Guests are expected to treat the villa and its contents with care and respect. Maximum occupancy must not be exceeded. Parties or events exceeding the maximum guest count require prior written approval and may incur additional charges. Quiet hours are observed between 10:00 PM and 8:00 AM.',
      },
      {
        title: '5. Guest Responsibilities',
        body: 'Guests are responsible for any damage, breakage, or loss caused during their stay. A security deposit is held on check-in and released within 7 business days of check-out, subject to inspection. Guests must leave the property in a clean and orderly condition.',
      },
      {
        title: '6. Age Restrictions',
        body: 'The primary guest making the reservation must be at least 21 years of age. Proof of identity (passport or government-issued ID) may be required.',
      },
      {
        title: '7. Smoking & Alcohol Policy',
        body: 'Smoking is strictly prohibited inside all villa buildings. Designated outdoor smoking areas are provided. Alcohol consumption is permitted responsibly by guests who are of legal drinking age (18+ in Costa Rica).',
      },
      {
        title: '8. Pet Policy',
        body: 'Pets are permitted with advance written approval and a non-refundable pet fee of $150 per stay. Guests with pets are responsible for any damage or additional cleaning required. Pets must be supervised at all times.',
      },
      {
        title: '9. Liability Disclaimer',
        body: 'Villas Tamarindo and its management shall not be liable for any personal injury, loss, or damage to personal belongings during a guest\'s stay. Guests use all facilities at their own risk. All guests are strongly advised to obtain comprehensive travel insurance.',
      },
      {
        title: '10. Changes to Terms',
        body: 'Villas Tamarindo reserves the right to modify these Terms and Conditions at any time. Updated terms will be published on our website. Continued use of our services constitutes acceptance of the revised terms.',
      },
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    content: [
      {
        title: '1. Information We Collect',
        body: 'We collect personal information that you voluntarily provide to us when making a reservation or enquiry. This includes your name, email address, phone number, postal address, payment information, and travel preferences.',
      },
      {
        title: '2. How We Use Your Information',
        body: 'We use your personal information to process bookings, communicate with you, provide concierge services, and improve our offerings. We may send you information about our services, special offers, and promotions with your consent.',
      },
      {
        title: '3. Data Security',
        body: 'We implement industry-standard security measures to protect your personal data. Payment information is processed via secure, PCI-compliant third-party processors. We do not store credit card details.',
      },
      {
        title: '4. Data Sharing',
        body: 'We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers (e.g., payment processors, property management systems) who are contractually bound to keep it confidential.',
      },
      {
        title: '5. Cookies',
        body: 'Our website uses cookies to enhance your browsing experience, analyse site traffic, and personalise content. You may control cookie settings through your browser. Disabling cookies may limit some website functionality.',
      },
      {
        title: '6. Your Rights (GDPR)',
        body: 'If you are located in the European Economic Area, you have the right to access, correct, or delete your personal data. You may also object to processing or request data portability. To exercise these rights, contact us at privacy@villastamarindo.com.',
      },
      {
        title: '7. Data Retention',
        body: 'We retain your personal data for as long as necessary to fulfil the purposes outlined in this policy, and as required by applicable law. Booking records are typically retained for 7 years for financial compliance.',
      },
    ],
  },
  {
    id: 'booking',
    label: 'Booking Policy',
    content: [
      {
        title: '1. Reservation Process',
        body: 'Submit your booking enquiry via our website or directly to our concierge team. Upon receipt, we will check availability and confirm within 24 hours. A booking is only confirmed upon payment of the deposit and receipt of our written confirmation.',
      },
      {
        title: '2. Modification Policy',
        body: 'Date changes are subject to availability and must be requested in writing at least 60 days before check-in. Modifications within 60 days of check-in may not be possible and are at the sole discretion of Villas Tamarindo. A modification fee may apply.',
      },
      {
        title: '3. No-Show Policy',
        body: 'In the event of a no-show or failure to arrive within 48 hours of the agreed check-in time without prior notice, the booking will be considered cancelled and the full rental fee will be forfeited.',
      },
      {
        title: '4. Refund Policy',
        body: 'Refunds are processed within 14 business days of cancellation approval. Refunds are issued via the original payment method. Stripe processing fees and any international wire transfer fees may be deducted from the refund amount.',
      },
      {
        title: '5. Dispute Resolution',
        body: 'Any disputes arising from a booking shall first be addressed through direct negotiation. If unresolved, disputes are subject to mediation under the laws of the Republic of Costa Rica. Both parties agree to attempt resolution in good faith before pursuing legal action.',
      },
    ],
  },
  {
    id: 'rules',
    label: 'House Rules',
    content: [
      {
        title: 'Check-in & Check-out',
        body: 'Check-in is from 3:00 PM. Check-out is by 11:00 AM. Early check-in or late check-out may be arranged subject to availability and may incur additional charges. Please notify us in advance.',
      },
      {
        title: 'Quiet Hours',
        body: 'Quiet hours are from 10:00 PM to 8:00 AM. Guests are expected to be considerate of the natural environment and neighbouring properties throughout their stay.',
      },
      {
        title: 'Maximum Occupancy',
        body: 'The maximum occupancy for each villa is strictly enforced: Villa Noches (24 guests), Villa Luma (20 guests), Villa Aya (20 guests). Exceeding the maximum occupancy without prior approval is a breach of the rental agreement.',
      },
      {
        title: 'Pool & Facilities',
        body: 'Pools are for the exclusive use of registered guests. No diving is permitted. Children under 12 must be supervised by an adult at all times. Pool access hours are 7:00 AM to 10:00 PM.',
      },
      {
        title: 'Security Deposit',
        body: 'A security deposit of $1,000 (or currency equivalent) is required at check-in. This is held against any damages, losses, or additional cleaning requirements. The deposit is released within 7 business days of check-out following satisfactory inspection.',
      },
      {
        title: 'Damage Policy',
        body: 'Guests are fully liable for any damage caused during their stay. Minor accidental damages should be reported to the villa manager immediately. The cost of repair or replacement will be deducted from the security deposit. Significant damages will be billed separately.',
      },
      {
        title: 'Events & Gatherings',
        body: 'Private events, parties, or gatherings involving non-registered guests require advance written approval. An additional event fee and a higher security deposit may apply. Commercial photography or filming requires a separate agreement.',
      },
    ],
  },
];

export default function LegalsPage() {
  const [activeTab, setActiveTab] = useState('terms');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const active = sections.find(s => s.id === activeTab);

  return (
    <div className="legals-page">
      <section className="legals-hero">
        <motion.div 
          className="container legals-hero-content"
          initial="hidden"
          animate="visible"
          variants={revealVariants}
        >
          <span className="overline">Legal</span>
          <h1>Legal Information</h1>
          <p>Villas Tamarindo — Terms, Privacy, and House Rules</p>
        </motion.div>
      </section>

      <section className="legals-main section">
        <div className="container">
          <motion.div 
            className="legals-tabs"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            {sections.map(s => (
              <button
                key={s.id}
                className={`legals-tab ${activeTab === s.id ? 'active' : ''}`}
                onClick={() => setActiveTab(s.id)}
              >
                {s.label}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              className="legals-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>{active.label}</h2>
              <p className="legals-updated">Last updated: January {new Date().getFullYear()}</p>
              {active.content.map((item, i) => (
                <div key={i} className="legals-section">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <motion.div 
            className="legals-footer-note"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
          >
            <p>
              For questions about our legal policies, please contact us at{' '}
              <a href="mailto:legal@villastamarindo.com">legal@villastamarindo.com</a>{' '}
              or visit our <Link to="/contact/">Contact Page</Link>.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
