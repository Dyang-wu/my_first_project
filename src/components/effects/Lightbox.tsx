import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Lightbox.css';

interface LightboxProps {
  src: string;
  alt: string;
  className?: string;
  thumbnail?: string;
}

export function Lightbox({ src, alt, className = '', thumbnail }: LightboxProps) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const openLightbox = useCallback(() => setOpen(true), []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, close]);

  return (
    <>
      <img
        src={thumbnail || src}
        alt={alt}
        className={`lightbox-trigger ${className}`}
        onClick={openLightbox}
        loading="lazy"
        style={{ cursor: 'zoom-in' }}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button className="lightbox-close" onClick={close} aria-label="关闭">
              ✕
            </button>
            <motion.img
              src={src}
              alt={alt}
              className="lightbox-img"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
