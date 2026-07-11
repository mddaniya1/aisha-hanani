import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const ANNOUNCEMENTS = [
  "Complimentary Shipping across Pakistan on orders above PKR 5,000",
  "Sanam Embroidered Cambric Collection '26 — Now Live",
  "In Atelier Fit Services: Visit our Karachi & Lahore flagships",
  "Flat 30% Off on Selected Unstitched Luxury Suits — Limited time only"
];

export default function TopBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <div id="top-announcement-bar" className="bg-brand-maroon text-[#FCFAF6] text-[11px] font-sans tracking-[0.15em] uppercase py-2 px-4 relative z-50 flex items-center justify-between border-b border-brand-maroon-dark/20">
      <div className="flex-1 text-center flex items-center justify-center gap-4">
        <button 
          id="prev-announcement"
          onClick={() => setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
          className="hover:text-brand-gold transition-colors duration-200"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="min-w-[280px] sm:min-w-[450px] overflow-hidden relative h-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center text-center truncate font-medium"
            >
              {ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <button 
          id="next-announcement"
          onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          className="hover:text-brand-gold transition-colors duration-200"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        id="dismiss-announcement"
        onClick={() => setVisible(false)}
        className="hover:text-brand-gold p-0.5 transition-colors duration-200"
        aria-label="Close Announcement"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
