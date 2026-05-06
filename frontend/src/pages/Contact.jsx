import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Toast from '../components/Toast/Toast';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', formData);
      setToast({ show: true, message: 'Message sent successfully!', type: 'success' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setToast({ show: true, message: 'Failed to send message. Try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section section">
      <div className="container">
        <motion.h2
          className="section-title gradient-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-container responsive-grid">
          <motion.div
            className="contact-info glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3>Let's Talk</h3>
            <p className="contact-desc">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
            </p>

            <div className="info-item">
              <span className="info-icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>jeevan592006@gamil.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>Chennai, Tamil Nadu, India</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-container glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group-row">
                <input
                  type="text"
                  placeholder="Your Name" required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Your Email" required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <input
                type="text"
                placeholder="Subject" required
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
              />
              <textarea
                placeholder="Your Message"
                rows="5" required
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      {toast.show && <Toast message={toast.message} type={toast.type} onClose={() => setToast({ show: false })} />}
    </section>
  );
};

export default Contact;
