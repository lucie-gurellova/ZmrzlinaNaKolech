'use client';

import Form from '../forms/Form';
import { motion } from 'framer-motion';

/**
 * Form section component at contact page
 */
export default function FormSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5, delay: 0.1 }}>
      <Form />
    </motion.section>
  );
}
