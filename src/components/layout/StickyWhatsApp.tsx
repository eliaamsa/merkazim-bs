'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function StickyWhatsApp() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 left-6 z-50"
      dir="ltr"
    >
      <Link
        href="https://wa.me/972540000000" // Will be configured with real number
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all group"
        aria-label="שלחו לנו הודעה ב-WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-12 right-0 bg-white text-neutral-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-neutral-200">
          שלחו לנו הודעה!
        </span>
      </Link>
    </motion.div>
  );
}
