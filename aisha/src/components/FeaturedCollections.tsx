import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface FeaturedCollectionsProps {
  onCollectionClick: (categoryName: string) => void;
}

const COLLECTIONS = [
  {
    title: "Ready to Wear",
    subtitle: "Tailored Luxury Pret",
    image: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    category: "Ready to Wear"
  },
  {
    title: "New In",
    subtitle: "Latest Campaign Drops",
    image: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    category: "New In"
  },
  {
    title: "Unstitched",
    subtitle: "Festive Fabrics",
    image: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    category: "Unstitched"
  },
  {
    title: "Seasonal Sale",
    subtitle: "Flat 25% & 30% Off",
    image: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    category: "Sale"
  }
];

export default function FeaturedCollections({ onCollectionClick }: FeaturedCollectionsProps) {
  return (
    <section id="featured-collections-row" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Symmetrical luxury headers */}
      <div className="text-center space-y-3 mb-12">
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-brand-gold block">
          Curated Portfolios
        </span>
        <h2 className="text-2xl sm:text-4xl font-serif text-brand-charcoal font-medium">
          Heritage Collections
        </h2>
        <div className="w-12 h-[1px] bg-brand-gold mx-auto mt-2" />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLLECTIONS.map((col, index) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            onClick={() => onCollectionClick(col.category)}
            className="group relative h-[380px] sm:h-[420px] bg-brand-clay/30 overflow-hidden cursor-pointer border border-brand-clay/40"
          >
            {/* Visual Background Asset */}
            <div className="absolute inset-0 select-none">
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1000ms] ease-out"
                referrerPolicy="no-referrer"
              />
              {/* Soft visual overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/20 to-transparent group-hover:via-brand-charcoal/10 transition-colors duration-500" />
            </div>

            {/* Content Details */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-left z-10">
              <span className="text-[9px] font-mono text-brand-gold uppercase tracking-[0.25em] mb-1 opacity-90">
                {col.subtitle}
              </span>
              <h3 className="text-xl font-serif text-brand-ivory font-medium tracking-wide">
                {col.title}
              </h3>
              
              {/* Expand Link */}
              <div className="mt-3 flex items-center gap-1.5 text-brand-ivory/80 text-[10px] font-sans font-semibold uppercase tracking-wider overflow-hidden">
                <span className="translate-y-0 group-hover:text-brand-gold transition-colors duration-300">
                  Shop Collection
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-gold group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </div>

            {/* Corner Decorative Frame Line */}
            <div className="absolute inset-4 border border-brand-gold/10 group-hover:border-brand-gold/35 pointer-events-none transition-colors duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
