import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section id="hero-campaign-section" className="relative h-[480px] sm:h-[620px] md:h-[750px] w-full bg-brand-charcoal overflow-hidden">
      {/* Background Campaign Image */}
      <div className="absolute inset-0 select-none">
        <img
          src="/src/assets/images/hero_campaign_banner_1783699863417.jpg"
          alt="Aisha Hanani Campaign Banner"
          className="w-full h-full object-cover opacity-85 scale-102 scale-x-100"
          referrerPolicy="no-referrer"
        />
        {/* Soft, rich gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/60 via-brand-charcoal/20 to-brand-charcoal/40" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end pb-12 sm:pb-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full text-left">
        <div className="max-w-xl md:max-w-2xl bg-brand-ivory/10 backdrop-blur-sm p-6 sm:p-10 border border-white/10 rounded-sm">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="space-y-4"
          >
            <p className="text-[10px] sm:text-xs font-mono font-semibold tracking-[0.3em] uppercase text-brand-gold">
              The Sovereign Campaign '26
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#FCFAF6] leading-tight font-medium tracking-wide">
              Sanam <br className="hidden sm:block" />
              <span className="italic font-normal font-serif">Cambric Luxury</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#FCFAF6]/80 font-sans leading-relaxed tracking-wide font-light">
              Crafted in delicate threadworks, intricate tilla trims, and pure premium cambric cottons. Celebrating heritage motifs meticulously stitched for the modern Pakistani aesthetic.
            </p>

            <div className="pt-3 flex flex-wrap gap-4">
              <button
                id="hero-cta-shop-now"
                onClick={onShopClick}
                className="bg-[#FCFAF6] hover:bg-brand-maroon text-brand-charcoal hover:text-[#FCFAF6] text-[11px] font-sans font-semibold uppercase tracking-[0.2em] px-8 py-3.5 flex items-center gap-2 group transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none"
              >
                Shop Current Drops
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
              </button>
              
              <button
                id="hero-cta-view-collection"
                onClick={onShopClick}
                className="bg-transparent hover:bg-brand-ivory/20 text-[#FCFAF6] border border-[#FCFAF6]/40 hover:border-[#FCFAF6] text-[11px] font-sans font-semibold uppercase tracking-[0.2em] px-8 py-3.5 transition-colors duration-300 focus:outline-none"
              >
                Explore Lookbook
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Symmetrical Floating details */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-6 text-[#FCFAF6]/40 font-mono text-[9px] uppercase tracking-[0.4em] [writing-mode:vertical-lr]">
        <span className="hover:text-brand-gold cursor-pointer transition-colors duration-200">Karachi</span>
        <div className="w-[1px] h-12 bg-white/20" />
        <span className="hover:text-brand-gold cursor-pointer transition-colors duration-200">Lahore</span>
        <div className="w-[1px] h-12 bg-white/20" />
        <span className="hover:text-brand-gold cursor-pointer transition-colors duration-200">Islamabad</span>
      </div>
    </section>
  );
}
