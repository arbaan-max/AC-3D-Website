'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const teamMembers = [
    {
        image: '/team/member-1.png',
        name: 'MARCUS CHEN',
        role: 'Lead Installation Engineer',
        experience: '12 years',
        specialty: 'Residential & High-Rise Systems',
    },
    {
        image: '/team/member-2.png',
        name: 'ELENA VASQUEZ',
        role: 'Climate Systems Architect',
        experience: '8 years',
        specialty: 'Smart Home Integration',
    },
    {
        image: '/team/member-3.png',
        name: 'JAMES THORNTON',
        role: 'Senior Service Technician',
        experience: '18 years',
        specialty: 'Commercial HVAC & Diagnostics',
    },
    {
        image: '/team/member-4.png',
        name: 'LIAM FOSTER',
        role: 'IoT & Automation Specialist',
        experience: '6 years',
        specialty: 'AI-Driven Climate Control',
    },
    {
        image: '/team/member-5.png',
        name: 'SARAH KIMURA',
        role: 'Air Quality Engineer',
        experience: '10 years',
        specialty: 'HEPA & Ionization Systems',
    },
];

export default function TeamCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const x = useTransform(scrollYProgress, [0.1, 0.9], ['5%', '-45%']);

    return (
        <section id="team" className="team-section" ref={containerRef}>
            <div className="team-header">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">OUR SPECIALISTS</span>
                    <h2 className="section-heading">
                        THE MINDS BEHIND<br />THE MACHINE.
                    </h2>
                    <p className="section-description">
                        World-class engineers and technicians dedicated to perfecting your climate.
                    </p>
                </motion.div>
            </div>

            <div className="team-carousel-wrapper">
                <motion.div className="team-carousel" ref={scrollRef} style={{ x }}>
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            className="team-card"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            data-hoverable="true"
                        >
                            <div className="team-card-image">
                                <img src={member.image} alt={member.name} />
                                <div className="team-card-gradient" />
                            </div>
                            <div className="team-card-info">
                                <h3 className="team-card-name">{member.name}</h3>
                                <p className="team-card-role">{member.role}</p>
                                <div className="team-card-details">
                                    <div className="team-detail">
                                        <span className="team-detail-label">EXP</span>
                                        <span className="team-detail-value">{member.experience}</span>
                                    </div>
                                    <div className="team-detail">
                                        <span className="team-detail-label">FOCUS</span>
                                        <span className="team-detail-value">{member.specialty}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
