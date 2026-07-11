import React, { useState } from "react";
import { X, Sparkles, Droplets, Wind, Flame, ShieldAlert, Check, Layers, Shirt, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FabricCareGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

type FabricType = "lawn" | "cambric" | "luxury";

export default function FabricCareGuide({ isOpen, onClose }: FabricCareGuideProps) {
  const [activeTab, setActiveTab] = useState<FabricType>("lawn");

  const fabricData = {
    lawn: {
      title: "Premium Lawn",
      subtitle: "Finely spun lightweight heritage cotton",
      description:
        "Our signature designer lawn is highly lightweight, premium combed cotton crafted for unmatched breathability. Due to its sheer, delicate weave, it requires gentle handling to retain its luster and thread cohesion.",
      properties: [
        "100% Combed Compact Cotton",
        "Breathable, high-thread-count weave",
        "Dyed with eco-safe premium colorfast pigments",
      ],
      careInstructions: [
        {
          icon: <Droplets className="w-4 h-4 text-brand-maroon" />,
          title: "Washing Guidelines",
          desc: "Always hand wash cold separately. If machine washing, use the gentlest 'delicate' cycle in a protective mesh laundry bag. Avoid harsh detergents or bleaching agents that weaken premium fibers.",
        },
        {
          icon: <Wind className="w-4 h-4 text-brand-maroon" />,
          title: "Drying Protocol",
          desc: "Line dry in shade. Avoid direct, scorching sunlight which can cause premium dyed shades to fade. Do not wring or twist fabric aggressively; let excess water drip-drain naturally.",
        },
        {
          icon: <Flame className="w-4 h-4 text-brand-maroon" />,
          title: "Ironing & Pressing",
          desc: "Iron on medium heat settings while the fabric is slightly damp for best crease removal. Alternatively, press with a protective clean cotton cloth placed over the fabric.",
        },
      ],
      atelierTip: "To prolong the brand-new crisp feel of lawn kurtas, a mild application of natural cold-water starch during the final rinse is highly recommended.",
    },
    cambric: {
      title: "Embellished Cambric",
      subtitle: "Crisp, dense cotton with structured form",
      description:
        "Aisha Hanani Cambric is a premium, slightly denser weave providing a smooth, structured silhouette. Often embellished with intricate machine-embroidery and lace trims, it demands specific care to protect the textured detailing.",
      properties: [
        "Medium-weight structured cotton yarn",
        "Resistant to light creasing & pilling",
        "Structured for bespoke pret and formal cuts",
      ],
      careInstructions: [
        {
          icon: <Droplets className="w-4 h-4 text-brand-maroon" />,
          title: "Washing Guidelines",
          desc: "Gentle cold soak for 5-10 minutes with premium mild silk liquid detergent. Swish gently without rubbing the embroidered panels. Rinse thoroughly with clean, cold water.",
        },
        {
          icon: <Wind className="w-4 h-4 text-brand-maroon" />,
          title: "Drying Protocol",
          desc: "Dry flat in shade. Laying the cambric apparel flat on a clean dry towel helps retain the original stitched shape and prevents heavy water weight from stretching the shoulders.",
        },
        {
          icon: <Flame className="w-4 h-4 text-brand-maroon" />,
          title: "Ironing & Pressing",
          desc: "Always iron inside-out (on the reverse side) on medium heat. This prevents iron-shining or melting of delicate gold/tilla threads and protects raised embroidery textures.",
        },
      ],
      atelierTip: "Store your cambric sets hung on broad padded wooden hangers rather than wire hangers, ensuring the crisp cuffs and dynamic collars maintain their structured drape.",
    },
    luxury: {
      title: "Luxury & Couture",
      subtitle: "Silk, Organza, Chiffon & Hand-Tilla",
      description:
        "Our high-end luxury ensembles feature exquisite pure Chinese silks, lightweight organza overlays, custom jacquards, and detailed hand-tilla embroidery. These artisan garments require professional luxury dry cleaning only.",
      properties: [
        "Pure Silk, Organza, and Chiffon blends",
        "Hand-embellished zari, tilla, beads, and glass-work",
        "Artisanal heritage construction",
      ],
      careInstructions: [
        {
          icon: <ShieldAlert className="w-4 h-4 text-brand-maroon" />,
          title: "Professional Dry Clean Only",
          desc: "Strictly dry clean under professional supervision at a reputable specialist. Water-washing will compromise pure silk tension, dissolve gold tilla luster, and warp delicate organza panels.",
        },
        {
          icon: <Flame className="w-4 h-4 text-brand-maroon" />,
          title: "Steam Pressing Only",
          desc: "Do not use a standard flat dry iron. Use a low-temperature vertical garment steamer held at least 4 inches away, or request low-heat dry press from specialized cleaners.",
        },
        {
          icon: <Layers className="w-4 h-4 text-brand-maroon" />,
          title: "Storage & Preservation",
          desc: "Keep garments folded in breathable cotton or muslin bags to shield from dust and humidity. Avoid hanging heavy embellished dresses by the shoulder straps as this distorts the fabric weave.",
        },
      ],
      atelierTip: "Avoid spraying heavy perfumes, body mists, or deodrants directly onto silk or hand-tilla panels. The oils and alcohol can chemically tarnish metal threads and stain silk permanently.",
    },
  };

  const selectedData = fabricData[activeTab];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl bg-[#FCFAF6] text-[#1A1A1A] rounded-sm shadow-2xl overflow-hidden border border-brand-gold/30 z-10 flex flex-col"
          >
            {/* Elegant Header */}
            <div className="bg-[#7D1A1A] text-white p-5 sm:p-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Shirt className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="font-serif text-lg tracking-wider font-semibold">
                    FABRIC CARE & ATELIER MAINTENANCE
                  </h3>
                  <p className="text-[9px] font-mono tracking-widest text-brand-gold uppercase">
                    Preserving Luxury & Pakistani Heritage Textures
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"
                aria-label="Close Care Guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Custom Tab Selectors */}
            <div className="flex border-b border-brand-clay/30 bg-[#F4F1EA] p-1.5 gap-1">
              {(Object.keys(fabricData) as FabricType[]).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`flex-1 py-2.5 text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wider transition-all rounded-sm ${
                    activeTab === tabKey
                      ? "bg-brand-maroon text-white shadow-sm"
                      : "text-brand-charcoal hover:bg-brand-clay/10"
                  }`}
                >
                  {fabricData[tabKey].title}
                </button>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto text-left scrollbar-thin">
              {/* Header Title inside guide */}
              <div className="space-y-1.5 pb-4 border-b border-brand-clay/35">
                <div className="flex items-center gap-2">
                  <h4 className="font-serif text-xl font-medium tracking-tight text-[#1A1A1A]">
                    {selectedData.title}
                  </h4>
                  <span className="text-[10px] font-mono tracking-widest text-brand-gold bg-brand-maroon/10 px-2 py-0.5 rounded-full font-bold uppercase">
                    Atelier Standard
                  </span>
                </div>
                <p className="text-xs text-brand-maroon font-serif italic">
                  {selectedData.subtitle}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed font-sans pt-1">
                  {selectedData.description}
                </p>
              </div>

              {/* Layout: Two Column breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left Side: Specific properties list */}
                <div className="md:col-span-4 bg-[#F4F1EA] p-4 rounded-sm space-y-3 border border-brand-clay/20">
                  <h5 className="text-[10px] font-mono uppercase tracking-wider text-brand-gold font-bold">
                    Material Specifications
                  </h5>
                  <ul className="space-y-2 text-xs text-gray-700">
                    {selectedData.properties.map((prop, index) => (
                      <li key={index} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-brand-maroon shrink-0 mt-0.5" />
                        <span>{prop}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-brand-clay/30 flex items-center gap-1.5 text-brand-maroon">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Premium Origin</span>
                  </div>
                </div>

                {/* Right Side: Care Instructions List */}
                <div className="md:col-span-8 space-y-5">
                  {selectedData.careInstructions.map((instruction, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-maroon/10 flex items-center justify-center shrink-0">
                        {instruction.icon}
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs font-sans font-bold text-brand-charcoal">
                          {instruction.title}
                        </h5>
                        <p className="text-xs text-gray-500 leading-relaxed font-sans">
                          {instruction.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Atelier Master Recommendation callout */}
              <div className="bg-brand-maroon/5 p-4 border-l-4 border-brand-maroon rounded-sm space-y-1.5">
                <div className="flex items-center gap-1.5 text-brand-maroon">
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <h5 className="text-xs font-sans font-bold uppercase tracking-wider">
                    ATELIER HOUSE RECOMMENDATION
                  </h5>
                </div>
                <p className="text-xs text-gray-700 font-serif leading-relaxed italic">
                  "{selectedData.atelierTip}"
                </p>
              </div>
            </div>

            {/* Bottom Footer Details */}
            <div className="bg-brand-clay/10 p-4 border-t border-brand-clay/35 text-center text-[9px] font-mono tracking-wider text-gray-400 uppercase">
              Aisha Hanani Couture Quality Assurance Department • Karachi Atelier
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
