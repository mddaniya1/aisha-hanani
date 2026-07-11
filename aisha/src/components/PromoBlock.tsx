import { useState } from "react";
import { Truck, MapPin, Sparkles, RefreshCw, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function PromoBlock() {
  const [selectedAtelier, setSelectedAtelier] = useState<string | null>(null);

  const ATELIERS = [
    {
      city: "Karachi Flagship Atelier",
      location: "Plot 4-C, Lane 2, Main Zamzama Commercial, Phase V, DHA",
      hours: "Mon - Sat: 11:00 AM - 10:00 PM | Sun: 2:00 PM - 10:00 PM",
      phone: "+92 (21) 3582-4112",
      type: "Flagship Couture & Ready to Wear"
    },
    {
      city: "Lahore Boutique",
      location: "Block K, Gulberg III (Opposite M.M. Alam Road)",
      hours: "Mon - Sun: 11:00 AM - 9:30 PM",
      phone: "+92 (42) 3578-8902",
      type: "Ready to Wear & Custom Fits"
    }
  ];

  return (
    <section id="promo-value-blocks" className="py-16 bg-[#F5F2EB]/50 border-t border-brand-clay/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Row 1: Brand Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="flex gap-4 text-left">
            <span className="p-3 bg-[#FCFAF6] border border-brand-clay/40 h-12 w-12 flex items-center justify-center text-brand-gold rounded-full">
              <Truck className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                Reliable Delivery
              </h3>
              <p className="text-[11px] font-sans text-gray-500 mt-1 leading-relaxed">
                Standard Shipping PKR 250 across Pakistan. Complimentary shipping on orders above PKR 5,000. Express next-day delivery available.
              </p>
            </div>
          </div>

          <div className="flex gap-4 text-left">
            <span className="p-3 bg-[#FCFAF6] border border-brand-clay/40 h-12 w-12 flex items-center justify-center text-brand-gold rounded-full">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                Luxury Handcraft
              </h3>
              <p className="text-[11px] font-sans text-gray-500 mt-1 leading-relaxed">
                Every thread carries generations of artisanal skill. Double-stitched seams, heavy zari border tapes, and custom metal hardware.
              </p>
            </div>
          </div>

          <div className="flex gap-4 text-left">
            <span className="p-3 bg-[#FCFAF6] border border-brand-clay/40 h-12 w-12 flex items-center justify-center text-brand-gold rounded-full">
              <RefreshCw className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                Stress-Free Exchange
              </h3>
              <p className="text-[11px] font-sans text-gray-500 mt-1 leading-relaxed">
                Enjoy 14-day hassle-free size exchanges. Simply dispatch it back or walk into any of our flagship physical stores.
              </p>
            </div>
          </div>

          <div className="flex gap-4 text-left">
            <span className="p-3 bg-[#FCFAF6] border border-brand-clay/40 h-12 w-12 flex items-center justify-center text-brand-gold rounded-full">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-serif font-medium text-sm text-brand-charcoal uppercase tracking-wider">
                Flagship Experience
              </h3>
              <p className="text-[11px] font-sans text-gray-500 mt-1 leading-relaxed">
                In-store fitting adjustments, personalized styling, and exclusive unstitched couture layouts.
              </p>
            </div>
          </div>

        </div>

        {/* Row 2: Store Locator Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-maroon text-white p-8 sm:p-12 relative overflow-hidden rounded-sm">
          
          <div className="lg:col-span-8 space-y-4 text-left relative z-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-brand-gold">
              Aisha Hanani Ateliers
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#FCFAF6] leading-tight font-light">
              Visit Us In-Person for Bespoke Fitting & Custom Linings
            </h2>
            <p className="text-xs sm:text-sm text-[#FCFAF6]/80 font-sans leading-relaxed font-light max-w-2xl">
              Immerse yourself in our sensory textile environment. Explore unstitched luxury lawn, touch intricate tilla laces, and consult with our master tailors for a perfect personalized drape.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end relative z-10 w-full">
            <button
              id="find-stores-cta"
              onClick={() => setSelectedAtelier(ATELIERS[0].city)}
              className="bg-brand-gold hover:bg-[#B3873C] text-brand-charcoal text-[11px] font-sans font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300 w-full lg:w-auto text-center"
            >
              Find Stores <ChevronRight className="w-4 h-4 inline-block ml-1" />
            </button>
          </div>

          {/* Symmetrical visual shapes background to represent premium craft */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.02] rounded-full translate-x-32 -translate-y-32 border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-brand-gold/[0.03] rounded-full border border-brand-gold/5 pointer-events-none" />
        </div>

      </div>

      {/* Atelier Detail Overlay Modal */}
      <AnimatePresence>
        {selectedAtelier && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAtelier(null)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto bg-[#FCFAF6] p-8 border border-brand-gold z-50 text-left shadow-2xl rounded-sm"
            >
              <div className="flex justify-between items-start border-b border-brand-clay pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-widest">
                    ATELIER ADDRESSES
                  </span>
                  <h3 className="text-xl font-serif text-brand-charcoal font-medium mt-1">
                    Store Locator
                  </h3>
                </div>
                <button
                  id="close-store-modal"
                  onClick={() => setSelectedAtelier(null)}
                  className="p-1 text-gray-400 hover:text-brand-maroon transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {ATELIERS.map((at) => (
                  <div key={at.city} className="border-b border-brand-clay/40 pb-4 last:border-0 last:pb-0">
                    <h4 className="text-sm font-serif font-semibold text-brand-maroon">
                      {at.city}
                    </h4>
                    <p className="text-[10px] font-mono text-brand-gold uppercase tracking-wider mt-0.5">
                      {at.type}
                    </p>
                    <p className="text-xs text-gray-700 font-sans mt-2">
                      {at.location}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-4 text-[11px] text-gray-500 font-sans">
                      <div>
                        <p className="font-semibold text-brand-charcoal">TIMINGS</p>
                        <p>{at.hours}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-brand-charcoal">PHONE</p>
                        <p>{at.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
