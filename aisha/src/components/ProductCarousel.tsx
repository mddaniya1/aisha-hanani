import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductCarouselProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  wishlistIds: string[];
  onWishlistToggle: (product: Product, e: React.MouseEvent) => void;
  onViewAllClick: () => void;
}

export default function ProductCarousel({
  products,
  onProductClick,
  wishlistIds,
  onWishlistToggle,
  onViewAllClick
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="product-carousel-section" className="py-16 sm:py-20 bg-[#FDFCF9] border-y border-brand-clay/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with Scroll Controllers */}
        <div className="flex items-end justify-between mb-10 border-b border-brand-clay/30 pb-4">
          <div className="text-left space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-brand-gold">
              Aisha Hanani Favorites
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-brand-charcoal font-medium">
              Top Picks for You
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="carousel-btn-left"
              onClick={() => handleScroll("left")}
              className="p-2 border border-brand-clay hover:border-brand-gold bg-brand-ivory text-brand-charcoal hover:text-brand-gold transition-all rounded-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="carousel-btn-right"
              onClick={() => handleScroll("right")}
              className="p-2 border border-brand-clay hover:border-brand-gold bg-brand-ivory text-brand-charcoal hover:text-brand-gold transition-all rounded-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-6 scrollbar-thin scroll-smooth no-scrollbar select-none"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[270px] sm:min-w-[300px] max-w-[300px] flex-none"
              style={{ scrollSnapSnapAlign: "start" }}
            >
              <ProductCard
                product={product}
                onProductClick={onProductClick}
                isWishlisted={wishlistIds.includes(product.id)}
                onWishlistToggle={onWishlistToggle}
              />
            </div>
          ))}

          {/* Branded View All Card at the end of Carousel */}
          <div
            id="carousel-view-all-tile"
            onClick={onViewAllClick}
            className="min-w-[240px] max-w-[240px] flex-none bg-brand-clay/20 border border-dashed border-brand-gold/40 flex flex-col justify-center items-center p-6 text-center cursor-pointer hover:bg-brand-clay/45 transition-colors duration-300"
          >
            <span className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center mb-4 text-brand-gold group-hover:bg-brand-gold/20">
              <ArrowRight className="w-5 h-5" />
            </span>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
              Complete Catalog
            </p>
            <h3 className="text-lg font-serif font-medium text-brand-charcoal mt-1 mb-2">
              Explore All Designs
            </h3>
            <span className="text-xs text-brand-maroon font-sans font-semibold uppercase tracking-wider flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
