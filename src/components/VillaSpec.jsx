import { ExternalLink } from 'lucide-react';
import './VillaSpec.css';

export default function VillaSpec({ villa }) {
  return (
    <div className="villa-specs-overlay">
      <div className="villa-specs-box">
        <h1>{villa.name}</h1>
        <p className="villa-tagline">{villa.tagline}</p>
        <div className="specs-divider" />
        <ul className="specs-list">
          <li><span className="spec-value">{villa.rooms}</span><span className="spec-label">Rooms</span></li>
          <li><span className="spec-value">{villa.bathrooms}</span><span className="spec-label">Bathrooms</span></li>
          <li><span className="spec-value">{villa.guests}</span><span className="spec-label">Max Guests</span></li>
          <li><span className="spec-value">{villa.poolSize}</span><span className="spec-label">Pool</span></li>
          <li><span className="spec-value">{villa.area}</span><span className="spec-label">Total Area</span></li>
        </ul>
        <a href={villa.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
          Book Your Stay <ExternalLink size={14} style={{ marginLeft: 6 }} />
        </a>
      </div>
    </div>
  );
}
