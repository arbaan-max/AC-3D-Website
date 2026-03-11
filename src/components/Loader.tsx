'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoaderProps {
  progress: number;
  isComplete: boolean;
}

export default function Loader({ progress, isComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true);
  const displayProgress = Math.min(Math.floor(progress), 100);
  const formattedProgress = displayProgress.toString().padStart(2, '0');

  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-container"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.div
            className="loader-brand"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            ARBAAN AC CLIMATE SYSTEMS
          </motion.div>

          <motion.div
            className="loader-percentage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {formattedProgress}
          </motion.div>

          <div className="loader-bar-track">
            <div
              className="loader-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <motion.div
            className="loader-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {progress < 30
              ? 'INITIALIZING SEQUENCE'
              : progress < 70
                ? 'LOADING ASSETS'
                : progress < 100
                  ? 'PREPARING EXPERIENCE'
                  : 'READY'}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
