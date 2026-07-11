import React from "react";
import { Heart } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  isWishlisted: boolean;
  onWishlistToggle: (product: Product, e: React.MouseEvent) => void;
}

export default function ProductCard({
  product,
  onProductClick,
  isWishlisted,
  onWishlistToggle
}: ProductCardProps) {
  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onProductClick(product)}
      className="group relative flex flex-col bg-[#FCFAF6] cursor-pointer border border-brand-clay/20 hover:shadow-md transition-all duration-300 pb-4 h-full"
    >
      {/* Product Image Stage (Primary & Hover Swapped Zoom Angle) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F2EB]">
        {/* Primary Image */}
        <img
          src={product.primaryImage}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-[800ms] ease-out group-hover:opacity-0 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Secondary Image (Detailed/Zoom Angle on hover) */}
        <img
          src={product.secondaryImage}
          alt={`${product.name} Detail`}
          className="absolute inset-0 w-full h-full object-cover object-center scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-108 transition-all duration-[800ms] ease-out select-none"
          style={{ transformOrigin: "top center" }} // Makes the zoom look like a close-up portrait detail!
          referrerPolicy="no-referrer"
        />

        {/* Wishlist Toggle Button */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={(e) => onWishlistToggle(product, e)}
          className="absolute top-3 right-3 p-2 bg-[#FCFAF6]/80 hover:bg-[#FCFAF6] backdrop-blur-sm rounded-full z-10 transition-colors duration-200 group-hover:scale-105"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors duration-200 ${
              isWishlisted
                ? "fill-brand-maroon text-brand-maroon"
                : "text-brand-charcoal hover:text-brand-maroon"
            }`}
          />
        </button>

        {/* Dynamic Badges */}
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="bg-brand-gold text-[#FCFAF6] text-[8px] font-mono tracking-widest uppercase px-2 py-0.5 font-bold">
              NEW DROP
            </span>
          )}
          {product.onSale && (
            <span className="bg-brand-maroon text-[#FCFAF6] text-[8px] font-mono tracking-widest uppercase px-2 py-0.5 font-bold">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Product Details Block */}
      <div className="pt-4 px-3 text-left flex flex-col flex-1 justify-between">
        <div className="space-y-1">
          {/* Fabric Line */}
          <p className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-medium">
            {product.fabric}
          </p>

          {/* Product Title */}
          <h3 className="text-sm font-serif font-medium text-brand-charcoal tracking-wide line-clamp-1 group-hover:text-brand-maroon transition-colors duration-200">
            {product.name}
          </h3>
        </div>

        {/* Pricing Rows */}
        <div className="pt-2 flex items-baseline gap-2">
          {product.onSale && product.salePrice ? (
            <>
              <span className="text-[13px] font-sans font-bold text-brand-maroon">
                PKR {product.salePrice.toLocaleString()}
              </span>
              <span className="text-[11px] font-sans text-gray-400 line-through">
                PKR {product.price.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="text-[13px] font-sans font-bold text-brand-charcoal">
              PKR {product.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
