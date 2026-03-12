import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { revealVariants } from '../hooks/useScrollReveal';
import './TestimonialCard.css';

export default function TestimonialCard({ quote, name, location, rating }) {
  return (
    <motion.div 
      className="testimonial-card"
      variants={revealVariants}
    >
      <div className="testimonial-stars">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} fill="#c9a978" color="#c9a978" />
        ))}
      </div>
      <blockquote>"{quote}"</blockquote>
      <div className="testimonial-author">
        <span className="author-name">{name}</span>
        <span className="author-location">{location}</span>
      </div>
    </motion.div>
  );
}
