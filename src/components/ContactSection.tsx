'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactSection() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: '',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-inner">
                <motion.div
                    className="contact-left"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                >
                    <span className="section-tag">GET IN TOUCH</span>
                    <h2 className="section-heading">
                        LET&apos;S ENGINEER<br />YOUR CLIMATE.
                    </h2>
                    <p className="contact-text">
                        Ready to transform your space? Our climate consultants are standing by
                        to design your perfect system.
                    </p>

                    <div className="contact-info-grid">
                        <div className="contact-info-item">
                            <span className="contact-info-label">EMAIL</span>
                            <a href="mailto:hello@auraclimate.com" className="contact-info-value" data-hoverable="true">
                                hello@auraclimate.com
                            </a>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-label">PHONE</span>
                            <a href="tel:+18005552782" className="contact-info-value" data-hoverable="true">
                                +1 (800) 555-ARBAAN AC
                            </a>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-label">HEADQUARTERS</span>
                            <span className="contact-info-value">
                                1200 Climate Drive<br />
                                San Francisco, CA 94107
                            </span>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-label">HOURS</span>
                            <span className="contact-info-value">
                                Mon – Fri: 8AM – 6PM PST<br />
                                Emergency: 24/7
                            </span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="contact-right"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="name">FULL NAME</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="form-input"
                                    placeholder="Your name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    suppressHydrationWarning
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="email">EMAIL</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="your@email.com"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    suppressHydrationWarning
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="phone">PHONE</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    className="form-input"
                                    placeholder="+1 (555) 000-0000"
                                    value={formState.phone}
                                    onChange={handleChange}
                                    suppressHydrationWarning
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="projectType">PROJECT TYPE</label>
                                <select
                                    id="projectType"
                                    name="projectType"
                                    className="form-input form-select"
                                    value={formState.projectType}
                                    onChange={handleChange}
                                >
                                    <option value="">Select type</option>
                                    <option value="residential">Residential</option>
                                    <option value="commercial">Commercial</option>
                                    <option value="hospitality">Hospitality</option>
                                    <option value="healthcare">Healthcare</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="message">MESSAGE</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-input form-textarea"
                                placeholder="Tell us about your project..."
                                rows={4}
                                value={formState.message}
                                onChange={handleChange}
                            />
                        </div>
                        <button type="submit" className="cta-button form-submit" data-hoverable="true">
                            <span>SEND INQUIRY</span>
                            <span className="arrow">→</span>
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
