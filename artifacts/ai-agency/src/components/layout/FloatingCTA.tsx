import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <a 
            href="https://calendly.com/autoploy/aiimplementationcall"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 gradient-cta text-white px-7 py-4 rounded-full font-semibold shadow-xl shadow-primary/30 hover:opacity-90 transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-base">Book a FREE Strategy Call</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
