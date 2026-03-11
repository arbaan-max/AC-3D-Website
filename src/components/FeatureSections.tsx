'use client';

import { motion } from 'framer-motion';

const features = [
    {
        id: 'technology',
        tag: 'TECHNOLOGY',
        title: 'ENGINEERED\nAT THE\nMOLECULAR LEVEL.',
        description:
            'Our proprietary NanoFlow™ compressor operates at frequencies below the threshold of human hearing. Combined with titanium-coated micro-fins and a brushless DC inverter motor, ARBAAN AC systems deliver maximum cooling with minimum energy.',
        specs: [
            { label: 'NOISE FLOOR', value: '19 dB' },
            { label: 'ENERGY RATING', value: 'A+++' },
            { label: 'COOLING CAPACITY', value: '5.2 kW' },
        ],
    },
    {
        id: 'design',
        tag: 'DESIGN',
        title: 'INVISIBLE BY\nINTENTION.',
        description:
            'Every ARBAAN AC unit is designed to vanish into your architecture. A seamless matte finish, no visible vents, and a profile thinner than a picture frame. Available in 12 colorways to match any interior palette — or custom-finished to your exact specification.',
        specs: [
            { label: 'THICKNESS', value: '16.8 cm' },
            { label: 'FINISHES', value: '12+' },
            { label: 'WEIGHT', value: '8.2 kg' },
        ],
    },
    {
        id: 'experience',
        tag: 'EXPERIENCE',
        title: 'YOUR CLIMATE,\nYOUR RULES.',
        description:
            'The ARBAAN AC app learns your preferences over time. Geo-fencing activates cooling before you arrive home. Sleep mode adjusts temperature through the night based on your sleep cycle. It\'s not smart — it\'s intuitive.',
        specs: [
            { label: 'SENSORS', value: '14' },
            { label: 'RESPONSE TIME', value: '0.8s' },
            { label: 'ZONES', value: '∞' },
        ],
    },
];

export default function FeatureSections() {
    return (
        <div className="features-container">
            {features.map((feature, index) => (
                <section
                    key={feature.id}
                    id={feature.id}
                    className={`feature-section ${index % 2 === 1 ? 'reversed' : ''}`}
                >
                    <div className="feature-inner">
                        <motion.div
                            className="feature-text"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <span className="section-tag">{feature.tag}</span>
                            <h2 className="feature-title">
                                {feature.title.split('\n').map((line, i) => (
                                    <span key={i}>
                                        {line}
                                        {i < feature.title.split('\n').length - 1 && <br />}
                                    </span>
                                ))}
                            </h2>
                            <p className="feature-description">{feature.description}</p>
                        </motion.div>

                        <motion.div
                            className="feature-specs"
                            initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        >
                            {feature.specs.map((spec, specIndex) => (
                                <motion.div
                                    key={specIndex}
                                    className="spec-item"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.3 + specIndex * 0.1 }}
                                    data-hoverable="true"
                                >
                                    <span className="spec-value">{spec.value}</span>
                                    <span className="spec-label">{spec.label}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <div className="feature-line" />
                </section>
            ))}
        </div>
    );
}
