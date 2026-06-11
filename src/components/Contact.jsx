import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear individual errors on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-slide-up">
          <h2>Get In <span className="gradient-text">Touch</span></h2>
          <p>Have a question or want to work together? Leave a message below!</p>
        </div>

        <div className="contact-grid grid-2 animate-slide-up">
          {/* Left: Contact Info */}
          <div className="contact-info">
            <h3 className="contact-subtitle">Contact Information</h3>
            <p className="contact-text-para">
              Feel free to reach out directly through email, phone call, or the adjacent contact form. I will respond to your queries as soon as possible.
            </p>

            <div className="info-cards-stack">
              <div className="info-card glass">
                <div className="info-card-icon"><Mail size={20} /></div>
                <div className="info-card-detail">
                  <span>Email Me</span>
                  <a href="mailto:abhinashpanigrahi9@gmail.com">abhinashpanigrahi9@gmail.com</a>
                </div>
              </div>

              <div className="info-card glass">
                <div className="info-card-icon"><Phone size={20} /></div>
                <div className="info-card-detail">
                  <span>Call Me</span>
                  <a href="tel:+917008455023">+91 7008455023</a>
                </div>
              </div>

              <div className="info-card glass">
                <div className="info-card-icon"><MapPin size={20} /></div>
                <div className="info-card-detail">
                  <span>Location</span>
                  <p>Bhubaneshwar, Odisha, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-container glass">
            {submitStatus === 'success' ? (
              <div className="form-success-alert">
                <CheckCircle size={48} className="success-icon" />
                <h3>Message Sent!</h3>
                <p>Thank you for getting in touch. I will read your message and reply back shortly.</p>
                <button className="btn btn-primary" onClick={() => setSubmitStatus(null)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group-row grid-2">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange}
                      className={errors.name ? 'input-error' : ''}
                      placeholder="e.g. John Doe"
                    />
                    {errors.name && <span className="error-msg"><AlertCircle size={12} /> {errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange}
                      className={errors.email ? 'input-error' : ''}
                      placeholder="e.g. john@example.com"
                    />
                    {errors.email && <span className="error-msg"><AlertCircle size={12} /> {errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    value={formData.subject} 
                    onChange={handleChange}
                    className={errors.subject ? 'input-error' : ''}
                    placeholder="e.g. Project Collaboration Query"
                  />
                  {errors.subject && <span className="error-msg"><AlertCircle size={12} /> {errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5"
                    value={formData.message} 
                    onChange={handleChange}
                    className={errors.message ? 'input-error' : ''}
                    placeholder="Type your message details here..."
                  ></textarea>
                  {errors.message && <span className="error-msg"><AlertCircle size={12} /> {errors.message}</span>}
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn-primary submit-btn">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
