import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingCTA() {
  return (
    <motion.a
      href="https://wa.me/917614012345?text=Hi%2C%20I%27m%20interested%20in%20joining%20Olympic%20Gym"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.3 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center text-white shadow-lg shadow-green-500/20 transition-colors"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  );
}
