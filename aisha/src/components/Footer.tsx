import React, { useState } from "react";
import { Mail, Instagram, Facebook, Youtube, Check, X, Search, Package, Truck, MapPin, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import FabricCareGuide from "./FabricCareGuide";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Order Tracking States
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackEmail, setTrackEmail] = useState("");
  const [trackingResult, setTrackingResult] = useState<any | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isTrackingLoading, setIsTrackingLoading] = useState(false);

  // Fabric Care Guide State
  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackOrderId.trim() || !trackEmail.trim()) return;

    setIsTrackingLoading(true);

    setTimeout(() => {
      // Simulate luxury order lookup with robust alphanumeric seed
      const cleanId = trackOrderId.toUpperCase().trim();
      let seed = 0;
      for (let i = 0; i < cleanId.length; i++) {
        seed += cleanId.charCodeAt(i);
      }
      
      const idNum = parseInt(trackOrderId.replace(/\D/g, "")) || (seed * 17) % 900000 + 100000;
      const isEven = seed % 2 === 0;

      const simulatedResult = {
        orderId: cleanId,
        email: trackEmail.toLowerCase().trim(),
        customerName: "Ayesha Khan",
        courier: "TCS Express Couture Handover",
        trackingNo: `TCS-${idNum}-KH`,
        estDelivery: isEven ? "July 13, 2026" : "July 15, 2026",
        status: isEven ? "dispatched" : "processing",
        statusText: isEven ? "Dispatched from Atelier" : "Atelier Customization in Progress",
        statusDesc: isEven 
          ? "Your luxury attire has been carefully wrapped in protective muslin and dispatched via premium air-cargo courier."
          : "Our Karachi craftsmen are currently finishing the hand embroidery and fine gold-thread detailing of your lawn kurtas.",
        steps: [
          {
            title: "Order Placed & Verified",
            date: "July 10, 2026 - 09:20 AM",
            desc: "Secured payment and dispatch coordinates locked.",
            done: true,
            active: !isEven,
          },
          {
            title: "Premium Stitching & Customization",
            date: "July 10, 2026 - 04:30 PM",
            desc: "Pret styling, embroidery checks, and steam-pressing at the DHA Karachi flagship atelier.",
            done: true,
            active: !isEven,
          },
          {
            title: "Muslin-Wrap & Premium Air-Dispatched",
            date: isEven ? "July 11, 2026 - 10:15 AM" : "Pending Atelier Handover",
            desc: "Safely sealed in premium dust bags and passed to local courier transport networks.",
            done: isEven,
            active: isEven,
          },
          {
            title: "Delivered to Doorstep",
            date: isEven ? "July 13, 2026 (Estimated)" : "Awaiting Shipping Dispatch",
            desc: "Secure signature verified upon delivery.",
            done: false,
            active: false,
          }
        ]
      };

      setTrackingResult(simulatedResult);
      setIsTrackingLoading(false);
      setHasSearched(true);
    }, 1100);
  };

  const closeTracking = () => {
    setIsTrackingOpen(false);
    setTrackOrderId("");
    setTrackEmail("");
    setTrackingResult(null);
    setHasSearched(false);
    setIsTrackingLoading(false);
  };

  return (
    <footer id="main-app-footer" className="bg-[#1C1C1C] text-[#FCFAF6] pt-16 pb-8 border-t-2 border-brand-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/5">
        
        {/* Column 1: Brand Info & Support (Help) */}
        <div className="lg:col-span-3 space-y-4 text-left">
          <h3 className="font-serif text-lg tracking-widest uppercase text-brand-gold">
            CUSTOMER SUPPORT
          </h3>
          <ul className="space-y-2.5 text-xs text-gray-400 font-sans">
            <li>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  window.dispatchEvent(new CustomEvent("open-support-chat", { detail: { topic: "FAQs & Enquiries" } })); 
                }} 
                className="hover:text-[#FCFAF6] transition-colors"
              >
                FAQs & Enquiries
              </a>
            </li>
            <li>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  setIsTrackingOpen(true); 
                  window.dispatchEvent(new CustomEvent("open-support-chat", { detail: { topic: "Track Your Order" } })); 
                }} 
                className="hover:text-[#FCFAF6] transition-colors font-semibold text-brand-gold"
              >
                Track Your Order
              </a>
            </li>
            <li>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  window.dispatchEvent(new CustomEvent("open-support-chat", { detail: { topic: "Exchanges & Returns" } })); 
                }} 
                className="hover:text-[#FCFAF6] transition-colors"
              >
                Store Exchanges & Returns
              </a>
            </li>
            <li>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  window.dispatchEvent(new CustomEvent("open-support-chat", { detail: { topic: "Disclaimers & Privacy" } })); 
                }} 
                className="hover:text-[#FCFAF6] transition-colors"
              >
                Disclaimers & Privacy Terms
              </a>
            </li>
            <li>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  window.dispatchEvent(new CustomEvent("open-support-chat", { detail: { topic: "Terms of Service" } })); 
                }} 
                className="hover:text-[#FCFAF6] transition-colors"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2: Brand / More From Aisha Hanani */}
        <div className="lg:col-span-3 space-y-4 text-left">
          <h3 className="font-serif text-lg tracking-widest uppercase text-brand-gold">
            THE ATELIER STORY
          </h3>
          <ul className="space-y-2.5 text-xs text-gray-400 font-sans">
            <li><a href="#" onClick={(e) => { e.preventDefault(); alert("About Us: Aisha Hanani is a premier designer house founded on weaving heritage tilla and gold threads into contemporary lightweight fabrics."); }} className="hover:text-[#FCFAF6] transition-colors">Our Heritage & Story</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); }} className="hover:text-[#FCFAF6] transition-colors">Behind The Seams (Blog)</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setIsCareGuideOpen(true); }} className="hover:text-[#FCFAF6] transition-colors font-semibold text-brand-gold">Fabric Care Guidelines</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); }} className="hover:text-[#FCFAF6] transition-colors">Workplace Ethical Crafting</a></li>
          </ul>
        </div>

        {/* Column 3: Contact / Get in Touch */}
        <div className="lg:col-span-3 space-y-4 text-left">
          <h3 className="font-serif text-lg tracking-widest uppercase text-brand-gold">
            GET IN TOUCH
          </h3>
          <div className="space-y-3 text-xs text-gray-400 font-sans">
            <p className="leading-relaxed">
              <span className="font-bold text-[#FCFAF6] block mb-1">Karachi Flagship:</span>
              Plot 4-C, Lane 2, Main Zamzama Commercial, Phase V, DHA, Karachi, Pakistan.
            </p>
            <p className="pt-2">
              <span className="font-bold text-[#FCFAF6] block mb-1">Client Relations:</span>
              Email: <a href="mailto:relations@aishahanani.com" className="hover:text-brand-gold font-mono">relations@aishahanani.com</a>
              <br />
              WhatsApp: <span className="font-mono text-brand-gold font-semibold">+92 (301) 4567-890</span>
            </p>
          </div>
        </div>

        {/* Column 4: Newsletter Signup */}
        <div className="lg:col-span-3 space-y-4 text-left">
          <h3 className="font-serif text-lg tracking-widest uppercase text-brand-gold">
            NEWSLETTER
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Subscribe to receive exclusive access to early campaign collections, lookbooks, and seasonal sales.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex items-center bg-[#2A2A2A] border border-white/10 rounded-sm overflow-hidden px-3">
              <Mail className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="email"
                required
                className="w-full bg-transparent border-0 py-2.5 text-xs text-white focus:outline-none focus:ring-0 placeholder-gray-500 font-sans"
                placeholder="Enter email coordinate..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-brand-gold hover:bg-[#B3873C] text-[#1C1C1C] text-xs font-sans font-bold uppercase tracking-[0.15em] transition-colors rounded-sm"
            >
              Subscribe Coordinates
            </button>
          </form>

          {/* Toast response */}
          <AnimatePresence>
            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-2.5 bg-brand-gold/10 border border-brand-gold/30 flex items-center gap-2 text-brand-gold text-[11px] rounded-sm"
              >
                <Check className="w-4 h-4" /> Subscription successful! Welcome to the Atelier.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Social, Payments, and Legal Copy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Social Media icons */}
        <div className="flex items-center gap-4">
          <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all" aria-label="Instagram">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all" aria-label="Facebook">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-charcoal transition-all" aria-label="YouTube">
            <Youtube className="w-4 h-4" />
          </a>
          {/* TikTok badge */}
          <a href="#" className="py-1 px-3 bg-white/5 text-[10px] rounded-full font-mono hover:bg-brand-gold hover:text-brand-charcoal transition-all font-bold tracking-widest uppercase">
            TikTok
          </a>
        </div>

        {/* Payment badges */}
        <div className="flex items-center gap-3 bg-white/5 py-1.5 px-4 rounded-sm border border-white/5 font-mono text-[9px] text-gray-400 tracking-wider">
          <span>COD AVAILABLE</span>
          <span className="text-white/20">|</span>
          <span className="text-[#FCFAF6] font-semibold font-sans">VISA</span>
          <span className="text-white/20">|</span>
          <span className="text-[#FCFAF6] font-semibold font-sans">MASTERCARD</span>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-[10px] text-gray-500 font-sans tracking-wide">
          <p>© 2026 Aisha Hanani Atelier. All Rights Reserved.</p>
          <p className="mt-0.5 text-[9px]">Designed with Premium Pakistani Heritage Craft.</p>
        </div>

      </div>

      {/* ORDER TRACKING OVERLAY PORTAL MODAL */}
      <AnimatePresence>
        {isTrackingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop with Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeTracking}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-lg bg-[#FCFAF6] text-[#1A1A1A] rounded-sm shadow-2xl overflow-hidden border border-brand-gold/30 z-10 flex flex-col"
            >
              {/* Header Header */}
              <div className="bg-[#7D1A1A] text-white p-5 sm:p-6 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-5 h-5 text-brand-gold" />
                  <div>
                    <h3 className="font-serif text-lg tracking-wider font-semibold">
                      ATELIER SHIPMENT TRACKING
                    </h3>
                    <p className="text-[9px] font-mono tracking-widest text-brand-gold uppercase">
                      Real-time Courier Coordinates
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeTracking}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"
                  aria-label="Close Tracking Portal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form & Tracking Display Body */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto text-left scrollbar-thin">
                {isTrackingLoading ? (
                  <div className="py-12 flex flex-col items-center justify-center space-y-4">
                    <div className="w-10 h-10 border-4 border-brand-maroon/20 border-t-brand-maroon rounded-full animate-spin" />
                    <div className="text-center space-y-1">
                      <p className="font-serif text-sm italic text-brand-maroon">Searching our Atelier archives...</p>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-brand-gold">Retrieving dispatch logs</p>
                    </div>
                  </div>
                ) : !hasSearched ? (
                  <form onSubmit={handleTrackSubmit} className="space-y-4">
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      Verify your premium dispatch details. Enter the Order/Receipt ID (e.g. <span className="font-mono font-bold text-brand-maroon">AH-294810</span> or <span className="font-mono font-bold text-brand-maroon">AH-382911</span>) and the email coordinate specified during secure checkout.
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-brand-gold font-bold block">
                          Order / Receipt ID
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 font-mono text-xs">
                            #
                          </span>
                          <input
                            type="text"
                            required
                            placeholder="AH-294810"
                            className="w-full bg-white border border-brand-clay/80 focus:border-brand-maroon p-3 pl-7 text-xs font-mono uppercase outline-none rounded-sm tracking-widest text-brand-charcoal"
                            value={trackOrderId}
                            onChange={(e) => setTrackOrderId(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-brand-gold font-bold block">
                          Email Address Coordinates
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                            <Mail className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="email"
                            required
                            placeholder="customer@example.com"
                            className="w-full bg-white border border-brand-clay/80 focus:border-brand-maroon p-3 pl-9 text-xs font-sans outline-none rounded-sm text-brand-charcoal"
                            value={trackEmail}
                            onChange={(e) => setTrackEmail(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-3.5 bg-brand-maroon hover:bg-[#5A1212] text-white text-xs font-sans font-bold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <Search className="w-4 h-4" /> Locate Shipment Status
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    {/* Active Shipment Indicator Header */}
                    <div className="bg-brand-clay/20 p-4 border border-brand-clay/40 rounded-sm flex flex-col sm:flex-row justify-between gap-3 text-xs">
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono uppercase">ORDER IDENTIFIER</p>
                        <p className="font-mono font-bold text-brand-maroon text-sm">{trackingResult?.orderId}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-sans uppercase">COURIER SERVICE</p>
                        <p className="font-sans font-bold text-brand-charcoal">{trackingResult?.courier}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono uppercase">TRACKING NO</p>
                        <p className="font-mono font-semibold text-brand-gold">{trackingResult?.trackingNo}</p>
                      </div>
                    </div>

                    {/* Overall Status Banner */}
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-brand-gold/15 text-brand-maroon">
                        <Package className="w-3 h-3" /> {trackingResult?.statusText}
                      </span>
                      <p className="text-xs text-gray-600 font-sans leading-relaxed pt-1">
                        {trackingResult?.statusDesc}
                      </p>
                    </div>

                    {/* Timeline Steps visual list */}
                    <div className="relative pl-6 space-y-6 border-l-2 border-brand-clay">
                      {trackingResult?.steps.map((step: any, idx: number) => (
                        <div key={idx} className="relative">
                          {/* Circle indicator pin */}
                          <span className={`absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 ${
                            step.done 
                              ? "bg-brand-maroon border-brand-maroon text-white" 
                              : "bg-white border-brand-clay text-gray-300"
                          }`}>
                            {step.done ? (
                              <Check className="w-2.5 h-2.5" />
                            ) : (
                              <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                            )}
                          </span>

                          <div className="space-y-0.5">
                            <h4 className={`text-xs font-serif font-bold ${
                              step.done ? "text-brand-charcoal" : "text-gray-400"
                            }`}>
                              {step.title}
                            </h4>
                            <p className="text-[10px] font-mono text-brand-gold uppercase tracking-wider">
                              {step.date}
                            </p>
                            <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Footer Details / Re-locate */}
                    <div className="pt-4 border-t border-brand-clay/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-500 font-sans">
                        <Calendar className="w-4 h-4 text-brand-gold" />
                        <span>Estimated Arrival: <strong className="text-brand-charcoal">{trackingResult?.estDelivery}</strong></span>
                      </div>
                      <button
                        onClick={() => setHasSearched(false)}
                        className="text-xs font-sans font-bold text-brand-maroon hover:text-brand-gold uppercase tracking-widest pb-0.5 border-b border-brand-maroon transition-colors"
                      >
                        Track Another Package
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Fine Print */}
              <div className="bg-brand-clay/10 p-4 border-t border-brand-clay/35 text-center text-[9px] font-mono tracking-wider text-gray-400 uppercase">
                Aisha Hanani Atelier Dispatch Department • Karachi Flagship
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FABRIC CARE GUIDE OVERLAY MODAL */}
      <FabricCareGuide isOpen={isCareGuideOpen} onClose={() => setIsCareGuideOpen(false)} />
    </footer>
  );
}
