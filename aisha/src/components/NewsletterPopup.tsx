import React, { useState, useEffect } from "react";
import { X, Mail, Sparkles, Check, Gift } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed or subscribed
    const isDismissed = localStorage.getItem("ah_newsletter_dismissed");
    if (isDismissed) return;

    // Time-delayed trigger: 5 seconds after mount
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    // Exit-intent trigger fallback
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 50) {
        setIsOpen(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    localStorage.setItem("ah_newsletter_dismissed", "true");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      localStorage.setItem("ah_newsletter_dismissed", "true");
      setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="relative w-full max-w-lg bg-[#FCFAF6] text-[#1A1A1A] rounded-sm overflow-hidden border border-brand-gold/30 shadow-2xl flex flex-col md:flex-row z-10"
          >
            {/* Left Accent Banner with Brand Texture / Design */}
            <div className="bg-[#7D1A1A] text-white p-6 md:w-5/12 flex flex-col justify-between relative overflow-hidden select-none">
              {/* Subtle background circles for luxurious texture */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full -mr-16 -mt-16 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/15 rounded-full -ml-12 -mb-12 pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">
                  Exclusive Invitation
                </span>
                <h3 className="font-serif text-2xl tracking-wide italic font-light leading-snug">
                  Aisha Hanani Atelier
                </h3>
              </div>

              <div className="relative z-10 pt-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <Gift className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <p className="text-[10px] font-sans tracking-wide uppercase text-gray-200">
                    Complimentary PKR 1,000 voucher on signing up.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <p className="text-[10px] font-sans tracking-wide uppercase text-gray-200">
                    VIP early access to seasonal silk drops.
                  </p>
                </div>
              </div>

              <p className="relative z-10 text-[9px] font-mono text-brand-gold uppercase tracking-wider mt-6">
                Premium couture collections
              </p>
            </div>

            {/* Right Form Side */}
            <div className="p-6 md:p-8 md:w-7/12 flex flex-col justify-center text-left relative">
              {/* Close Button */}
              <button
                onClick={handleDismiss}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#7D1A1A] transition-colors p-1"
                aria-label="Dismiss newsletter popup"
              >
                <X className="w-5 h-5" />
              </button>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-serif text-xl font-medium tracking-tight text-[#1A1A1A]">
                      Join the Circle
                    </h4>
                    <p className="text-xs text-gray-500 font-sans leading-relaxed">
                      Be the first to explore luxurious embroidered fabrics, campaign lookbooks, and private seasonal sales.
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-widest text-[#7D1A1A] font-bold block">
                        Email Coordinates
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                          <Mail className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="email"
                          required
                          placeholder="Your email address..."
                          className="w-full bg-white border border-brand-clay/80 focus:border-[#7D1A1A] p-2.5 pl-9 text-xs font-sans outline-none rounded-sm text-brand-charcoal"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-maroon hover:bg-[#5A1212] text-white text-xs font-sans font-bold uppercase tracking-[0.15em] rounded-sm transition-all shadow-sm hover:shadow-lg"
                    >
                      Request VIP Access
                    </button>
                  </div>

                  <p className="text-[9px] text-gray-400 font-sans italic text-center">
                    You can unsubscribe at any time. We protect your credentials.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 text-center py-6"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-700">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-brand-charcoal">
                      Inshallah, You're Subscribed!
                    </h4>
                    <p className="text-xs text-gray-500">
                      Your complimentary voucher has been dispatched to your email coordinates. Welcome to Aisha Hanani.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
