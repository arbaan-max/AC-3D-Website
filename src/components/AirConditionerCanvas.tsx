'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useMotionValueEvent,
} from 'framer-motion';

const TOTAL_FRAMES = 168;
const FRAME_PATH = (index: number) =>
    `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

interface AirConditionerCanvasProps {
    onLoadProgress: (progress: number) => void;
    onLoadComplete: () => void;
}

export default function AirConditionerCanvas({
    onLoadProgress,
    onLoadComplete,
}: AirConditionerCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 60,
        damping: 20,
        restDelta: 0.0001,
    });

    // Frame index derived from smooth scroll progress
    const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    // Glow intensity for the Arctic Precision section (45-70%)
    const glowOpacity = useTransform(scrollYProgress, [0.35, 0.45, 0.7, 0.8], [0, 0.6, 0.6, 0]);
    const glowScale = useTransform(scrollYProgress, [0.35, 0.55, 0.7, 0.8], [0.8, 1.2, 1.1, 0.8]);

    // Temperature from 28 to 18
    const temperature = useTransform(scrollYProgress, [0, 1], [28, 18]);
    const springTemp = useSpring(temperature, { stiffness: 80, damping: 25 });

    // Section visibility
    const heroOpacity = useTransform(scrollYProgress, [0, 0.08, 0.15, 0.2], [0, 1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.08, 0.15, 0.2], [20, 0, 0, -30]);

    const intakeOpacity = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.43], [0, 1, 1, 0]);
    const intakeY = useTransform(scrollYProgress, [0.18, 0.25, 0.38, 0.43], [20, 0, 0, -30]);

    const coreOpacity = useTransform(scrollYProgress, [0.43, 0.5, 0.65, 0.72], [0, 1, 1, 0]);
    const coreY = useTransform(scrollYProgress, [0.43, 0.5, 0.65, 0.72], [20, 0, 0, -30]);

    const flowOpacity = useTransform(scrollYProgress, [0.72, 0.78, 0.88, 0.92], [0, 1, 1, 0]);
    const flowY = useTransform(scrollYProgress, [0.72, 0.78, 0.88, 0.92], [20, 0, 0, -30]);

    const ctaOpacity = useTransform(scrollYProgress, [0.9, 0.95], [0, 1]);
    const ctaY = useTransform(scrollYProgress, [0.9, 0.95], [40, 0]);

    // Progress bar
    const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    // Preload images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = FRAME_PATH(i);
            img.onload = () => {
                loadedCount++;
                const progress = (loadedCount / TOTAL_FRAMES) * 100;
                onLoadProgress(progress);
                if (loadedCount === TOTAL_FRAMES) {
                    setIsLoaded(true);
                    onLoadComplete();
                }
            };
            img.onerror = () => {
                loadedCount++;
                const progress = (loadedCount / TOTAL_FRAMES) * 100;
                onLoadProgress(progress);
                if (loadedCount === TOTAL_FRAMES) {
                    setIsLoaded(true);
                    onLoadComplete();
                }
            };
            images.push(img);
        }

        imagesRef.current = images;
    }, [onLoadProgress, onLoadComplete]);

    // Canvas rendering
    const renderFrame = useCallback(
        (index: number) => {
            const canvas = canvasRef.current;
            if (!canvas || !isLoaded) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const safeIndex = Math.max(0, Math.min(Math.round(index), TOTAL_FRAMES - 1));
            const img = imagesRef.current[safeIndex];

            if (img && img.complete && img.naturalWidth > 0) {
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
            }
        },
        [isLoaded]
    );

    useMotionValueEvent(frameIndex, 'change', (latest) => {
        renderFrame(latest);
    });

    // Render first frame when loaded
    useEffect(() => {
        if (isLoaded) {
            renderFrame(0);
        }
    }, [isLoaded, renderFrame]);

    return (
        <>
            {/* Scroll Progress Bar */}
            <motion.div className="scroll-progress" style={{ width: progressWidth }} />

            {/* Temperature Indicator */}
            <TemperatureDisplay springTemp={springTemp} scrollYProgress={scrollYProgress} />

            <div ref={containerRef} className="scroll-container">
                <div className="canvas-sticky">
                    <div className="canvas-wrapper">
                        {/* Blue Glow */}
                        <motion.div
                            className="canvas-glow"
                            style={{ opacity: glowOpacity, scale: glowScale }}
                        />

                        {/* Canvas */}
                        <canvas
                            ref={canvasRef}
                            className="ac-canvas"
                            style={{
                                position: 'relative',
                                zIndex: 1,
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                            }}
                        />

                        {/* Overlay Sections */}
                        <div className="section-overlay">
                            {/* Beat A: Hero */}
                            <motion.div
                                className="section-content left"
                                style={{
                                    opacity: heroOpacity,
                                    y: heroY,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                }}
                            >
                                <div className="section-label">INTRODUCING</div>
                                <h1 className="section-title">SILENCE IN FORM.</h1>
                                <p className="section-subtitle">
                                    The evolution of climate control. Designed to disappear into your space
                                    while commanding the air around you.
                                </p>
                                <div className="feature-row">
                                    <span className="feature-pill" data-hoverable="true">WHISPER-QUIET</span>
                                    <span className="feature-pill" data-hoverable="true">ZERO DRAFT</span>
                                    <span className="feature-pill" data-hoverable="true">AI CLIMATE</span>
                                </div>
                            </motion.div>

                            {/* Beat B: Intake */}
                            <motion.div
                                className="section-content right"
                                style={{
                                    opacity: intakeOpacity,
                                    y: intakeY,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                }}
                            >
                                <div className="section-label right-aligned">AIRFLOW ENGINEERING</div>
                                <h2 className="section-title">
                                    TOTAL AIR<br />RE-IMAGINED.
                                </h2>
                                <p className="section-subtitle">
                                    360-degree intake geometry. Zero turbulence. Every molecule of air is
                                    captured, conditioned, and released in perfect laminar flow.
                                </p>
                                <div className="feature-row right-aligned">
                                    <span className="feature-pill" data-hoverable="true">360° INTAKE</span>
                                    <span className="feature-pill" data-hoverable="true">0% TURBULENCE</span>
                                </div>
                            </motion.div>

                            {/* Beat C: Core */}
                            <motion.div
                                className="section-content left"
                                style={{
                                    opacity: coreOpacity,
                                    y: coreY,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                }}
                            >
                                <div className="section-label">PRECISION CORE</div>
                                <h2 className="section-title">
                                    ARCTIC<br />PRECISION.
                                </h2>
                                <p className="section-subtitle">
                                    Titanium-coated cooling fins engineered at the molecular level.
                                    Each fin is 0.3mm thin — delivering maximum thermal exchange
                                    with zero acoustic signature.
                                </p>
                                <div className="feature-row">
                                    <span className="feature-pill" data-hoverable="true">TITANIUM FINS</span>
                                    <span className="feature-pill" data-hoverable="true">0.3MM PRECISION</span>
                                    <span className="feature-pill" data-hoverable="true">SILENT CORE</span>
                                </div>
                            </motion.div>

                            {/* Beat D: Flow */}
                            <motion.div
                                className="section-content right"
                                style={{
                                    opacity: flowOpacity,
                                    y: flowY,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                }}
                            >
                                <div className="section-label right-aligned">PURIFICATION</div>
                                <h2 className="section-title">
                                    BEYOND<br />COOLING.
                                </h2>
                                <p className="section-subtitle">
                                    Integrated HEPA-13 ionization strips every particle from your air.
                                    Breathe purity. Feel nothing but perfect temperature.
                                </p>
                                <div className="feature-row right-aligned">
                                    <span className="feature-pill" data-hoverable="true">HEPA-13</span>
                                    <span className="feature-pill" data-hoverable="true">ION PURIFICATION</span>
                                    <span className="feature-pill" data-hoverable="true">99.97% CLEAN</span>
                                </div>
                            </motion.div>

                            {/* Beat E: CTA */}
                            <motion.div
                                className="section-content center"
                                style={{
                                    opacity: ctaOpacity,
                                    y: ctaY,
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                <div className="section-label center-aligned">THE FUTURE IS HERE</div>
                                <h2 className="section-title">UPGRADE YOUR AIR.</h2>
                                <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                                    Experience silence, purity, and precision — engineered for those who demand more.
                                </p>
                                <button className="cta-button" data-hoverable="true">
                                    <span>RESERVE YOURS</span>
                                    <span className="arrow">→</span>
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Temperature Display Sub-component
function TemperatureDisplay({
    springTemp,
    scrollYProgress,
}: {
    springTemp: ReturnType<typeof useSpring>;
    scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
    const [temp, setTemp] = useState(28);
    const [progress, setProgress] = useState(0);

    useMotionValueEvent(springTemp, 'change', (latest) => {
        setTemp(Math.round(latest));
    });

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        setProgress(latest);
    });

    const isWarm = temp > 23;

    return (
        <div className="temp-indicator">
            <div className="temp-label">AMBIENT</div>
            <div className={`temp-value ${isWarm ? 'warm' : 'cool'}`}>
                {temp}
                <span className="temp-unit">°C</span>
            </div>
        </div>
    );
}
