'use client';

import { motion, type Variants } from 'framer-motion';

const projects = [
    {
        image: '/projects/residential.png',
        title: 'THE PENTHOUSE',
        category: 'RESIDENTIAL',
        location: 'London, UK',
        description: 'Complete climate ecosystem for a 4,200 sq ft luxury penthouse with panoramic city views.',
    },
    {
        image: '/projects/office.png',
        title: 'AURORA HQ',
        category: 'COMMERCIAL',
        location: 'Singapore',
        description: 'Zone-controlled climate architecture across 12 floors of premium office space.',
    },
    {
        image: '/projects/hotel.png',
        title: 'THE MERIDIAN',
        category: 'HOSPITALITY',
        location: 'Dubai, UAE',
        description: 'Bespoke room-by-room climate intelligence for a 5-star boutique hotel.',
    },
    {
        image: '/projects/restaurant.png',
        title: 'NOIR DINING',
        category: 'HOSPITALITY',
        location: 'New York, USA',
        description: 'Silent airflow engineering for Michelin-starred dining without a whisper.',
    },
    {
        image: '/projects/medical.png',
        title: 'VITALIS CLINIC',
        category: 'HEALTHCARE',
        location: 'Zurich, CH',
        description: 'Medical-grade HEPA-13 purification across 60 treatment rooms.',
    },
    {
        image: '/projects/villa.png',
        title: 'CASA SERENA',
        category: 'RESIDENTIAL',
        location: 'Cape Town, SA',
        description: 'Smart home climate integration with landscape-responsive automation.',
    },
];

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.23, 1, 0.32, 1],
        },
    },
};

export default function WorksGrid() {
    return (
        <section id="works" className="works-section">
            <div className="section-header">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">PORTFOLIO</span>
                    <h2 className="section-heading">
                        SPACES WE&apos;VE<br />TRANSFORMED.
                    </h2>
                    <p className="section-description">
                        From penthouses to hospitals, every project is a testament to precision climate engineering.
                    </p>
                </motion.div>
            </div>

            <motion.div
                className="works-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
            >
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="work-card"
                        variants={itemVariants}
                        whileHover={{ y: -8 }}
                        transition={{ duration: 0.3 }}
                        data-hoverable="true"
                    >
                        <div className="work-card-image">
                            <img src={project.image} alt={project.title} />
                            <div className="work-card-overlay" />
                        </div>
                        <div className="work-card-content">
                            <div className="work-card-meta">
                                <span className="work-card-category">{project.category}</span>
                                <span className="work-card-dot">·</span>
                                <span className="work-card-location">{project.location}</span>
                            </div>
                            <h3 className="work-card-title">{project.title}</h3>
                            <p className="work-card-desc">{project.description}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
