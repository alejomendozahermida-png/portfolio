import React from 'react';
import { motion } from 'framer-motion';
import { TextEffect } from './motion/primitives';

export default function SectionHead({ label, aside }) {
  return (
    <div className="section-head">
      <motion.span
        className="section-line"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <TextEffect key={label} as="span" per="char" preset="blur" speedReveal={2} inView className="eyebrow">
        {label}
      </TextEffect>
      {aside !== undefined && (
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {aside}
        </motion.span>
      )}
    </div>
  );
}
