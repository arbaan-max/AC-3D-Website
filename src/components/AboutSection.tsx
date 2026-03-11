'use client';

import { motion } from 'framer-motion';

const stats = [
    { value: '12+', label: 'YEARS OF EXCELLENCE' },
    { value: '340+', label: 'PROJECTS DELIVERED' },
    { value: '99.7%', label: 'CLIENT SATISFACTION' },
    { value: '18', label: 'COUNTRIES SERVED' },
];

export default function AboutSection() {
    return (
        <section id="about" className="about-section">
            <div className="about-inner">
                <motion.div
                    className="about-left"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                >
                    <span className="section-tag">ABOUT ARBAAN AC</span>
                    <h2 className="section-heading">
                        REDEFINING THE<br />AIR YOU BREATHE.
                    </h2>
                    <div className="about-divider" />
                    <p className="about-text">
                        Founded in 2014, ARBAAN AC Climate Systems was born from a singular obsession:
                        that the air surrounding you should be as meticulously crafted as the
                        spaces you inhabit.
                    </p>
                    <p className="about-text">
                        We don&apos;t install air conditioners. We engineer invisible climate
                        ecosystems — seamlessly integrated, whisper-silent, and intelligent enough
                        to anticipate your comfort before you even think about it.
                    </p>
                    <p className="about-text">
                        Every ARBAAN AC system is designed by our in-house team of thermal engineers,
                        acousticians, and industrial designers. Because climate control isn&apos;t
                        just a utility. It&apos;s an experience.
                    </p>
                </motion.div>

                <motion.div
                    className="about-right"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 * index }}
                            >
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
