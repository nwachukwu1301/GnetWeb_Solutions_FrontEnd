import React, { useEffect, useRef, useState } from 'react';
import Hero from './Hero';
import './styles/Contact.css';

const Contact = () => {
  const pageRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: 'Website Design (UI/UX)',
    budget: 'Not sure yet',
    message: ''
  });

  const [status, setStatus] = useState({
    sending: false,
    sent: false
  });

  // Safe scroll reveal animation matching your other pages
  useEffect(() => {
    if (!pageRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = pageRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ sending: true, sent: false });

    const personalEmail = 'nwachukuwustephen@gmail.com';
    const whatsappNumber = '2347065318393';

    const whatsappText =
      `Hello Gnetweb Solutions! 👋\n\n` +
      `*New Project Inquiry:*\n` +
      `• *Name:* ${formData.fullName}\n` +
      `• *Email:* ${formData.email}\n` +
      `• *Phone:* ${formData.phone || 'Not provided'}\n` +
      `• *Service:* ${formData.service}\n` +
      `• *Budget:* ${formData.budget}\n\n` +
      `*Message:*\n${formData.message}`;

    const whatsappUrl = `https://wa.me{2347065318393}?text=${encodeURIComponent(
      whatsappText
    )}`;

    // 1. Send email silently in the background to your personal Gmail
    fetch(`https://formsubmit.co{nwachukuwustephen@gmail.com}`, {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `New Gnetweb Inquiry: ${formData.service} from ${formData.fullName}`,
        _replyto: formData.email,
        _template: 'table',
        Name: formData.fullName,
        Email: formData.email,
        Phone: formData.phone || 'Not provided',
        Service: formData.service,
        Budget: formData.budget,
        Message: formData.message
      })
    })
      .catch(() => {
        // Prevents unhandled promise rejection errors
      })
      .finally(() => {
        setStatus({ sending: false, sent: true });
      });

    // 2. Open WhatsApp immediately on click
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page" ref={pageRef}>
      <Hero />

      <section className="contact-section">
        <div className="container">
          {/* Header */}
          <div className="section-header reveal">
            <span className="eyebrow">Contact Us</span>
            <h2>Let’s Build Something Meaningful Together</h2>
            <p className="section-subtitle">
              Skip the formal pitch decks. Fill out the form below to send your inquiry straight to our email and WhatsApp for an immediate response.
            </p>
          </div>

          <div className="contact-grid">
            {/* Left Column: Contact Info Cards */}
            <div className="contact-info-column reveal">
              <div className="info-box">
                <span className="info-label">Instant Chat</span>
                <h3>WhatsApp Direct</h3>
                <p>Reach us directly for fast consultations, project quotes, and training inquiries.</p>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-direct-btn"
                >
                  Chat on WhatsApp (+234 706 531 8393) &rarr;
                </a>
              </div>

              <div className="info-box">
                <span className="info-label">Official Email</span>
                <h3>Send Us an Email</h3>
                <p>For formal proposals, partnerships, and project briefs.</p>
                <a href="mailto:info@gnetwebsolutions.com" className="contact-link">
                  info@gnetwebsolutions.com
                </a>
              </div>

              <div className="info-box">
                <span className="info-label">Office Location</span>
                <h3>Benin City Hub</h3>
                <p>Pipeline Road, Ologbo, Benin City, Edo State, Nigeria.</p>
                <span className="hours-badge">Mon – Fri: 9:00 AM – 5:00 PM (WAT)</span>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="contact-form-card reveal">
              <h3>Send Us a Message</h3>
              <p className="form-intro">
                Your inquiry will be sent to our email inbox and opened in WhatsApp automatically.
              </p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+234 800 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Needed *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="Website Design (UI/UX)">Website Design (UI/UX)</option>
                      <option value="Web Development / Custom Web App">Web Development / Custom Web App</option>
                      <option value="Data Analytics & Growth Insights">Data Analytics & Growth Insights</option>
                      <option value="Online / Physical Tech Training">Online / Physical Tech Training</option>
                      <option value="Cloud Hosting & Maintenance">Cloud Hosting & Maintenance</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Estimated Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="Not sure yet">Not sure yet — let's discuss</option>
                    <option value="Starter Website">Starter Business Website</option>
                    <option value="Custom Web App / E-Commerce">Custom Web App / E-Commerce</option>
                    <option value="Enterprise Solution">Full Enterprise Digital Solution</option>
                    <option value="Training Package">Individual / Corporate Training</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details or Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us about your project, timeline, or goals..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="submit-whatsapp-btn"
                  disabled={status.sending}
                >
                  {status.sending ? 'Sending...' : 'Send via Email & WhatsApp →'}
                </button>

                {status.sent && (
                  <p className="submit-note">
                    Sent! Your inquiry was dispatched to our email and WhatsApp. Didn’t see WhatsApp open?{' '}
                    <a
                      href="https://wa.me"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Click here to open WhatsApp directly
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
