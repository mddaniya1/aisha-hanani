import React, { useState, useMemo } from "react";
import { Heart, ShoppingBag, ChevronDown, Check, Info, Shield, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { PRODUCTS } from "../data";
import ProductCard from "./ProductCard";

interface ProductDetailPageProps {
  product: Product;
  onBackClick: () => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
  wishlistIds: string[];
  onWishlistToggle: (product: Product, e: React.MouseEvent) => void;
  onRelatedProductClick: (prod: Product) => void;
}

export default function ProductDetailPage({
  product,
  onBackClick,
  onAddToCart,
  wishlistIds,
  onWishlistToggle,
  onRelatedProductClick
}: ProductDetailPageProps) {
  const [activeImage, setActiveImage] = useState<string>(product.primaryImage);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("desc");
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const isWishlisted = wishlistIds.includes(product.id);

  // Gallery images list
  const gallery = useMemo(() => {
    return [product.primaryImage, product.secondaryImage, product.primaryImage];
  }, [product]);

  // Related products selection
  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.subCategory === product.subCategory)
    ).slice(0, 4);
  }, [product]);

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize && product.sizes[0] !== "Unstitched") {
      alert("Please select your preferred size prior to adding to bag.");
      return;
    }
    const size = selectedSize || product.sizes[0] || "Free Size";
    onAddToCart(product, size, selectedColor, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <div id="product-detail-page" className="py-8 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Return to gallery header */}
      <div className="text-left mb-8">
        <button
          id="back-to-catalog"
          onClick={onBackClick}
          className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-brand-gold hover:text-brand-maroon transition-colors flex items-center gap-1.5 focus:outline-none"
        >
          ← Return to Atelier Portfolio
        </button>
      </div>

      {/* Product Split Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* LEFT ASPECT: GALLERY VIEW */}
        <div className="md:col-span-7 grid grid-cols-12 gap-4">
          {/* Vertical Thumbnail List (Desktop) */}
          <div className="hidden sm:flex sm:col-span-2 flex-col gap-3">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`aspect-[3/4] border transition-all ${
                  activeImage === img
                    ? "border-brand-gold scale-102 ring-2 ring-brand-gold/15"
                    : "border-brand-clay/40 hover:border-brand-gold"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* Large Focused Stage */}
          <div className="col-span-12 sm:col-span-10 relative overflow-hidden bg-brand-clay/10 border border-brand-clay/30 aspect-[3/4]">
            {/* Magnifying cursor zoom container */}
            <div className="w-full h-full overflow-hidden relative group/zoom">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-115 origin-center cursor-zoom-in"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* New / Sale Corner Tags */}
            <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
              {product.isNew && (
                <span className="bg-brand-gold text-[#FCFAF6] text-[8px] font-mono tracking-widest uppercase px-2.5 py-1 font-bold">
                  NEW DROP
                </span>
              )}
              {product.onSale && (
                <span className="bg-brand-maroon text-[#FCFAF6] text-[8px] font-mono tracking-widest uppercase px-2.5 py-1 font-bold">
                  SALE COLLECTION
                </span>
              )}
            </div>
          </div>

          {/* Inline Thumbnail Grid (Mobile Only) */}
          <div className="flex sm:hidden col-span-12 gap-2 mt-2 justify-center">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-14 h-18 border ${
                  activeImage === img ? "border-brand-gold" : "border-brand-clay/40"
                }`}
              >
                <img
                  src={img}
                  alt="mobile thumb"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT ASPECT: ORDER CONFIG DETAILS */}
        <div className="md:col-span-5 text-left space-y-8">
          
          {/* Header Metadata */}
          <div className="space-y-2 border-b border-brand-clay pb-5">
            <span className="text-xs font-mono tracking-widest text-brand-gold uppercase font-semibold">
              {product.fabric}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-brand-charcoal font-medium leading-snug">
              {product.name}
            </h2>
            <p className="text-xs font-mono text-gray-400">SKU: AH-PR-{product.id.toUpperCase()}</p>

            {/* Pricing Section */}
            <div className="pt-4 flex items-baseline gap-3">
              {product.onSale && product.salePrice ? (
                <>
                  <span className="text-2xl font-sans font-bold text-brand-maroon">
                    PKR {product.salePrice.toLocaleString()}
                  </span>
                  <span className="text-sm font-sans text-gray-400 line-through">
                    PKR {product.price.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono text-[#FCFAF6] bg-brand-maroon px-2 py-0.5 tracking-wider font-bold">
                    {product.discountPercentage}% OFF
                  </span>
                </>
              ) : (
                <span className="text-2xl font-sans font-bold text-brand-charcoal">
                  PKR {product.price.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Color Selection Swatches */}
          {product.colors.length > 0 && (
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase text-brand-maroon tracking-wider block">
                Color Accent: <span className="text-brand-charcoal font-bold">{selectedColor}</span>
              </span>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform hover:scale-105 focus:outline-none ${
                      selectedColor === c.name
                        ? "border-brand-gold scale-105 ring-2 ring-brand-gold/25"
                        : "border-brand-clay/60"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {selectedColor === c.name && (
                      <Check className="w-4 h-4 text-brand-charcoal" style={{ filter: "invert(1)" }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector Box */}
          {product.sizes.length > 0 && product.sizes[0] !== "Unstitched" && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-maroon tracking-wider">
                  Select Size (Standard Fit)
                </span>
                <button
                  id="size-guide-trigger"
                  onClick={() => toggleAccordion("sizeguide")}
                  className="text-[10px] font-sans font-bold text-brand-gold hover:underline uppercase tracking-wider"
                >
                  Size Guide & Measurements
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const isActive = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-12 h-11 border text-xs font-mono font-semibold transition-all focus:outline-none rounded-sm ${
                        isActive
                          ? "bg-brand-maroon border-brand-maroon text-[#FCFAF6] font-bold"
                          : "border-brand-clay hover:border-brand-gold text-brand-charcoal bg-transparent"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stepper Quantity Control */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono font-bold uppercase text-brand-maroon tracking-wider block">
              Quantity Selection
            </span>
            <div className="inline-flex items-center border border-brand-clay bg-white rounded-sm">
              <button
                id="qty-decrement"
                onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                className="px-3.5 py-2 text-brand-charcoal hover:text-brand-maroon hover:bg-brand-clay/10 transition-colors font-bold text-sm"
              >
                -
              </button>
              <span className="px-6 py-2 text-xs font-mono font-bold border-x border-brand-clay text-brand-charcoal bg-transparent">
                {quantity}
              </span>
              <button
                id="qty-increment"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2 text-brand-charcoal hover:text-brand-maroon hover:bg-brand-clay/10 transition-colors font-bold text-sm"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Action Buttons: Add to Bag, Toggle Wishlist */}
          <div className="flex gap-4 pt-3 border-t border-brand-clay/30">
            <button
              id="detail-add-to-bag"
              onClick={handleAddToCart}
              className={`flex-1 py-4 text-xs font-sans font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md focus:outline-none rounded-sm ${
                justAdded
                  ? "bg-green-700 text-white"
                  : "bg-brand-maroon hover:bg-brand-maroon-dark text-[#FCFAF6] hover:shadow-lg"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </>
              )}
            </button>

            <button
              id="detail-toggle-wishlist"
              onClick={(e) => onWishlistToggle(product, e)}
              className="p-4 border border-brand-clay hover:border-brand-maroon text-brand-charcoal hover:text-brand-maroon bg-white transition-colors flex items-center justify-center rounded-sm"
              aria-label="Wishlist Detail"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-brand-maroon text-brand-maroon" : ""}`} />
            </button>
          </div>

          {/* Expandable Accordions: Description, Size Guide, Shipping & Returns */}
          <div className="space-y-3 pt-6 border-t border-brand-clay/30">
            
            {/* Accordion: Description */}
            <div className="border border-brand-clay/40 bg-white">
              <button
                onClick={() => toggleAccordion("desc")}
                className="w-full p-4 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-xs font-serif font-semibold text-brand-charcoal uppercase tracking-wider">
                  Description & Composition
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${activeAccordion === "desc" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {activeAccordion === "desc" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 text-xs text-gray-600 font-sans leading-relaxed space-y-2 border-t border-brand-clay/10">
                      <p>{product.description}</p>
                      <p className="font-semibold text-brand-charcoal pt-2">COMPOSITION:</p>
                      <p>{product.composition}</p>
                      <p className="font-semibold text-brand-charcoal pt-2">CARE INSTRUCTIONS:</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {product.careInstructions.map((ci, idx) => (
                          <li key={idx}>{ci}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion: Size Guide */}
            <div className="border border-brand-clay/40 bg-white">
              <button
                onClick={() => toggleAccordion("sizeguide")}
                className="w-full p-4 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-xs font-serif font-semibold text-brand-charcoal uppercase tracking-wider">
                  Atelier Size Guide
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${activeAccordion === "sizeguide" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {activeAccordion === "sizeguide" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 text-xs text-gray-600 font-sans leading-relaxed border-t border-brand-clay/10">
                      <p className="mb-3">All measurements are listed in inches. Fits are loose and traditional unless stated.</p>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse border border-brand-clay/60 text-center text-[11px]">
                          <thead>
                            <tr className="bg-brand-clay/20 font-mono">
                              <th className="border border-brand-clay p-2">Size</th>
                              <th className="border border-brand-clay p-2">Chest</th>
                              <th className="border border-brand-clay p-2">Shoulder</th>
                              <th className="border border-brand-clay p-2">Sleeve</th>
                              <th className="border border-brand-clay p-2">Length</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-brand-clay p-2 font-bold font-mono">XS</td>
                              <td className="border border-brand-clay p-2">18.5</td>
                              <td className="border border-brand-clay p-2">13.5</td>
                              <td className="border border-brand-clay p-2">20</td>
                              <td className="border border-brand-clay p-2">38</td>
                            </tr>
                            <tr className="bg-brand-clay/10">
                              <td className="border border-brand-clay p-2 font-bold font-mono">S</td>
                              <td className="border border-brand-clay p-2">19.5</td>
                              <td className="border border-brand-clay p-2">14.0</td>
                              <td className="border border-brand-clay p-2">21</td>
                              <td className="border border-brand-clay p-2">39</td>
                            </tr>
                            <tr>
                              <td className="border border-brand-clay p-2 font-bold font-mono">M</td>
                              <td className="border border-brand-clay p-2">21.0</td>
                              <td className="border border-brand-clay p-2">15.0</td>
                              <td className="border border-brand-clay p-2">21.5</td>
                              <td className="border border-brand-clay p-2">41</td>
                            </tr>
                            <tr className="bg-brand-clay/10">
                              <td className="border border-brand-clay p-2 font-bold font-mono">L</td>
                              <td className="border border-brand-clay p-2">23.0</td>
                              <td className="border border-brand-clay p-2">16.0</td>
                              <td className="border border-brand-clay p-2">22</td>
                              <td className="border border-brand-clay p-2">42</td>
                            </tr>
                            <tr>
                              <td className="border border-brand-clay p-2 font-bold font-mono">XL</td>
                              <td className="border border-brand-clay p-2">24.5</td>
                              <td className="border border-brand-clay p-2">16.5</td>
                              <td className="border border-brand-clay p-2">22.5</td>
                              <td className="border border-brand-clay p-2">43</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion: Shipping & Exchanges */}
            <div className="border border-brand-clay/40 bg-white">
              <button
                onClick={() => toggleAccordion("ship")}
                className="w-full p-4 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-xs font-serif font-semibold text-brand-charcoal uppercase tracking-wider">
                  Shipping & Hassle-free Exchange
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${activeAccordion === "ship" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {activeAccordion === "ship" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 pt-0 text-xs text-gray-600 font-sans leading-relaxed space-y-2 border-t border-brand-clay/10">
                      <p>• Standard courier dispatch within 3-4 working days across Pakistan. Express COD shipping available within 24 hours.</p>
                      <p>• Complimentary delivery for all purchases exceeding PKR 5,000.</p>
                      <p>• We accommodate exchanges within 14 calendar days of fulfillment. Products must remain unwashed, unstiffened, with all premium brand labels attached.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>

      {/* RELATED PRODUCTS BOTTOM CAROUSEL */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-brand-clay/35">
          <div className="text-left mb-8 space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-brand-gold">
              Complete the Look
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-brand-charcoal font-medium">
              You May Also Like
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <div key={p.id} onClick={() => onRelatedProductClick(p)}>
                <ProductCard
                  product={p}
                  onProductClick={onRelatedProductClick}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onWishlistToggle={onWishlistToggle}
                />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
