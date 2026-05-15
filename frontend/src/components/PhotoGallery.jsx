import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';

function getRandomRotation(min, max, direction) {
  const val = Math.random() * (max - min) + min;
  return val * (direction === 'left' ? -1 : 1);
}

function Photo({ src, alt, width, height, direction }) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation(getRandomRotation(1, 4, direction));
  }, [direction]);

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileTap={{ scale: 1.18, zIndex: 9999 }}
      whileHover={{ scale: 1.08, rotateZ: 2 * (direction === 'left' ? -1 : 1), zIndex: 9999 }}
      whileDrag={{ scale: 1.1, zIndex: 9999 }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width, height,
        cursor: 'grab',
        userSelect: 'none',
        touchAction: 'none',
        WebkitUserSelect: 'none',
        flexShrink: 0,
      }}
      draggable={false}
    >
      <div style={{
        width: '100%', height: '100%',
        overflow: 'hidden',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.3)',
      }}>
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '16px' }}
        />
      </div>
    </motion.div>
  );
}

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export function PhotoGallery({ photos, photoWidth = 200, photoHeight = 260 }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Distribute photos symmetrically around center
  const count = photos.length;
  const spread = 170; // px between each photo
  const photoVariants = {
    hidden: { x: 0, y: 0 },
    visible: (custom) => ({
      x: custom.x,
      y: custom.y,
      transition: { type: 'spring', stiffness: 65, damping: 13, mass: 1, delay: custom.order * 0.1 },
    }),
  };

  const decorated = photos.map((p, i) => {
    const mid = (count - 1) / 2;
    const offsetX = (i - mid) * spread;
    const offsetY = Math.abs(i - mid) * 12 + (i % 2 === 0 ? 8 : 0);
    return {
      ...p,
      order: i,
      x: `${offsetX}px`,
      y: `${offsetY}px`,
      zIndex: count - i,
      direction: i < count / 2 ? 'left' : 'right',
    };
  });

  return (
    <div style={{ position: 'relative', height: photoHeight + 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? 'visible' : 'hidden'}
      >
        <div style={{ position: 'relative', width: photoWidth, height: photoHeight }}>
          {[...decorated].reverse().map(photo => (
            <motion.div
              key={photo.src}
              style={{ position: 'absolute', top: 0, left: 0, zIndex: photo.zIndex }}
              variants={photoVariants}
              custom={{ x: photo.x, y: photo.y, order: photo.order }}
            >
              <Photo
                src={photo.src}
                alt={photo.alt || ''}
                width={photoWidth}
                height={photoHeight}
                direction={photo.direction}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
