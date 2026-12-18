import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getDB } from '../data/db';

export default function Home() {
  const db = getDB();
  const [idx, setIdx] = useState(0);
  const slides = db.heroSlides;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="hero" style={{ minHeight: 'calc(100vh - 70px)' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[idx].id}
          className="hero-slide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="hero-content">
            <span className="hero-badge">{slides[idx].badge}</span>
            <h1>{slides[idx].title}</h1>
            <p>{slides[idx].subtitle}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="hero-dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={i === idx ? 'active' : ''}
            onClick={() => setIdx(i)}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
