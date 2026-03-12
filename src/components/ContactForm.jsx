import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import './ContactForm.css';

export default function ContactForm({ villaId = "" }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', villa: villaId, checkin: '', checkout: '', guests: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  if (submitted) {
    return (
      <div className="form-success">
        <CheckCircle2 size={48} color="var(--gold)" />
        <h3>Thank You!</h3>
        <p>Your enquiry has been received. Our concierge team will respond within 24 hours.</p>
        <button className="btn" onClick={() => setSubmitted(false)}>Send Another enquiry</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className={`form-group ${errors.name ? 'error' : ''}`}>
          <label>Full Name *</label>
          <input name="name" type="text" placeholder="John Smith" value={form.name} onChange={handleChange} />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className={`form-group ${errors.email ? 'error' : ''}`}>
          <label>Email Address *</label>
          <input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>
      <div className="form-row">
        <div className={`form-group ${errors.phone ? 'error' : ''}`}>
          <label>Phone Number *</label>
          <input name="phone" type="tel" placeholder="+1 212 555 0100" value={form.phone} onChange={handleChange} />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
        <div className="form-group">
          <label>Property of Interest</label>
          <select name="villa" value={form.villa} onChange={handleChange}>
            <option value="">Select a Villa</option>
            <option value="noches">Villa Noches</option>
            <option value="luma">Villa Luma</option>
            <option value="aya">Villa Aya</option>
            <option value="unsure">Not Sure Yet</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Check-in Date</label>
          <input name="checkin" type="date" value={form.checkin} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Check-out Date</label>
          <input name="checkout" type="date" value={form.checkout} onChange={handleChange} />
        </div>
      </div>
      <div className="form-group">
        <label>Number of Guests</label>
        <input name="guests" type="number" min="1" max="24" placeholder="e.g. 8" value={form.guests} onChange={handleChange} />
      </div>
      <div className="form-group">
        <label>Message</label>
        <textarea name="message" rows="5" placeholder="Tell us about your dream stay..." value={form.message} onChange={handleChange} />
      </div>
      <button type="submit" className="btn form-submit-btn">Send enquiry</button>
    </form>
  );
}
