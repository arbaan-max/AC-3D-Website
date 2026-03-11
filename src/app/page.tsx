'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import Loader from '@/components/Loader';
import AirConditionerCanvas from '@/components/AirConditionerCanvas';
import AboutSection from '@/components/AboutSection';
import WorksGrid from '@/components/WorksGrid';
import FeatureSections from '@/components/FeatureSections';
import TeamCarousel from '@/components/TeamCarousel';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Custom cursor state
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorExpanded, setCursorExpanded] = useState(false);

  const handleLoadProgress = useCallback((progress: number) => {
    setLoadProgress(progress);
  }, []);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
    setTimeout(() => setShowContent(true), 1000);
  }, []);

  // Custom cursor logic
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('[data-hoverable="true"]') ||
        target.closest('.cta-button') ||
        target.closest('a')
      ) {
        setCursorExpanded(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('[data-hoverable="true"]') ||
        target.closest('.cta-button') ||
        target.closest('a')
      ) {
        setCursorExpanded(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;

      e.preventDefault();
      const targetId = href.slice(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        // Update URL hash without jumping
        window.history.pushState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className={`custom-cursor ${cursorExpanded ? 'expanded' : ''}`}
      />

      {/* Loader */}
      <Loader progress={loadProgress} isComplete={isLoaded} />

      {/* Navigation */}
      <motion.nav
        className="nav-bar"
        initial={{ opacity: 0, y: -20 }}
        animate={showContent ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="nav-brand">
          ARBAAN AC<span>.</span>
        </div>
        <ul className="nav-links">
          <li><a href="#technology" data-hoverable="true">Technology</a></li>
          <li><a href="#design" data-hoverable="true">Design</a></li>
          <li><a href="#works" data-hoverable="true">Projects</a></li>
          <li><a href="#team" data-hoverable="true">Team</a></li>
          <li><a href="#about" data-hoverable="true">About</a></li>
          <li><a href="#contact" data-hoverable="true">Contact</a></li>
        </ul>
      </motion.nav>

      {/* Main Content */}
      <main className="page-container">
        {/* Hero AC Scrollytelling — untouched */}
        <AirConditionerCanvas
          onLoadProgress={handleLoadProgress}
          onLoadComplete={handleLoadComplete}
        />

        {/* About Section */}
        <AboutSection />

        {/* Technology / Design / Experience */}
        <FeatureSections />

        {/* Works / Projects Grid */}
        <WorksGrid />

        {/* Team Carousel */}
        <TeamCarousel />

        {/* Contact */}
        <ContactSection />
      </main>

      {/* Enhanced Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-col">
              <div className="footer-brand-name">
                ARBAAN AC<span>.</span>
              </div>
              <p className="footer-brand-text">
                Redefining climate control through precision engineering,
                silent operation, and intelligent design. Because the air
                you breathe should be extraordinary.
              </p>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Company</h4>
              <ul>
                <li><a href="#about" data-hoverable="true">About Us</a></li>
                <li><a href="#works" data-hoverable="true">Projects</a></li>
                <li><a href="#team" data-hoverable="true">Our Team</a></li>
                <li><a href="#" data-hoverable="true">Careers</a></li>
                <li><a href="#" data-hoverable="true">Press</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Services</h4>
              <ul>
                <li><a href="#" data-hoverable="true">Residential</a></li>
                <li><a href="#" data-hoverable="true">Commercial</a></li>
                <li><a href="#" data-hoverable="true">Hospitality</a></li>
                <li><a href="#" data-hoverable="true">Healthcare</a></li>
                <li><a href="#" data-hoverable="true">Maintenance</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Support</h4>
              <ul>
                <li><a href="#contact" data-hoverable="true">Contact</a></li>
                <li><a href="#" data-hoverable="true">Documentation</a></li>
                <li><a href="#" data-hoverable="true">Warranty</a></li>
                <li><a href="#" data-hoverable="true">Privacy Policy</a></li>
                <li><a href="#" data-hoverable="true">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">
              © 2026 ARBAAN AC CLIMATE SYSTEMS. ALL RIGHTS RESERVED.
            </span>
            <span className="footer-tagline">
              DESIGNED IN BANGALORE. ENGINEERED FOR THE WORLD.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
