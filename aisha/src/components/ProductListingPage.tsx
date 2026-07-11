import React, { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, ArrowUpDown, RefreshCw, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { PRODUCTS } from "../data";
import ProductCard from "./ProductCard";

interface ProductListingPageProps {
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  selectedSubCategory: string | null;
  setSelectedSubCategory: (sub: string | null) => void;
  onProductClick: (product: Product) => void;
  wishlistIds: string[];
  onWishlistToggle: (product: Product, e: React.MouseEvent) => void;
  searchQuery: string;
}

const FABRICS = ["Cambric", "Jacquard", "Lawn", "Silk", "Cotton"];
const SIZES = ["XS", "S", "M", "L", "XL", "Unstitched"];
const COLORS = [
  { name: "Ivory", hex: "#FCFAF6" },
  { name: "Maroon", hex: "#5C131E" },
  { name: "Emerald", hex: "#0F4C3A" },
  { name: "Rose", hex: "#E0A899" },
  { name: "Indigo", hex: "#1D2D50" },
  { name: "White", hex: "#FFFFFF" }
];

export default function ProductListingPage({
  selectedCategory,
  setSelectedCategory,
  selectedSubCategory,
  setSelectedSubCategory,
  onProductClick,
  wishlistIds,
  onWishlistToggle,
  searchQuery
}: ProductListingPageProps) {
  // Filters State
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(16000);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [page, setPage] = useState<number>(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Clear all active filters
  const handleClearFilters = () => {
    setSelectedSizes([]);
    setSelectedFabrics([]);
    setSelectedColors([]);
    setPriceRange(16000);
    setSortBy("recommended");
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setPage(1);
  };

  const isFilterActive =
    selectedSizes.length > 0 ||
    selectedFabrics.length > 0 ||
    selectedColors.length > 0 ||
    priceRange < 16000 ||
    selectedCategory !== null ||
    selectedSubCategory !== null ||
    searchQuery !== "";

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Wishlist specific query (triggered from Header Wishlist Icon)
    if (searchQuery === "wishlist") {
      result = result.filter(p => wishlistIds.includes(p.id));
      return result;
    }

    // Category Filter
    if (selectedCategory) {
      if (selectedCategory === "New In") {
        result = result.filter((p) => p.isNew);
      } else {
        result = result.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );
      }
    }

    // Subcategory Filter
    if (selectedSubCategory) {
      result = result.filter(
        (p) =>
          p.subCategory.toLowerCase() === selectedSubCategory.toLowerCase() ||
          p.productType.toLowerCase() === selectedSubCategory.toLowerCase()
      );
    }

    // Search Query Text Filter
    if (searchQuery && searchQuery !== "wishlist") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sizes Filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    // Fabrics Filter
    if (selectedFabrics.length > 0) {
      result = result.filter((p) =>
        selectedFabrics.some((sf) =>
          p.fabric.toLowerCase().includes(sf.toLowerCase())
        )
      );
    }

    // Colors Filter
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) =>
          selectedColors.some((sc) => c.name.toLowerCase().includes(sc.toLowerCase()))
        )
      );
    }

    // Price Filter
    result = result.filter((p) => {
      const currentPrice = p.salePrice || p.price;
      return currentPrice <= priceRange;
    });

    // Sorting Logic
    if (sortBy === "price-low") {
      result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [
    selectedCategory,
    selectedSubCategory,
    searchQuery,
    selectedSizes,
    selectedFabrics,
    selectedColors,
    priceRange,
    sortBy,
    wishlistIds
  ]);

  // Pagination Logic
  const itemsPerPage = 6;
  const paginatedProducts = useMemo(() => {
    const startIndex = (page - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
    setPage(1);
  };

  const toggleFabric = (fabric: string) => {
    setSelectedFabrics((prev) =>
      prev.includes(fabric) ? prev.filter((f) => f !== fabric) : [...prev, fabric]
    );
    setPage(1);
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
    setPage(1);
  };

  return (
    <div id="product-catalog-page" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Title & Breadcrumb */}
      <div className="text-left mb-8 space-y-2">
        <div className="flex gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-400">
          <span className="hover:text-brand-gold cursor-pointer" onClick={() => setSelectedCategory(null)}>
            Aisha Hanani
          </span>
          <span>/</span>
          <span className="text-brand-charcoal">
            {selectedCategory || "All Designs"}
          </span>
          {selectedSubCategory && (
            <>
              <span>/</span>
              <span className="text-brand-gold">{selectedSubCategory}</span>
            </>
          )}
        </div>
        <h1 className="text-3xl font-serif text-brand-charcoal font-medium">
          {searchQuery === "wishlist"
            ? "Your Saved Wishlist"
            : selectedCategory
            ? selectedCategory
            : "The Complete Atelier"}
          {searchQuery && searchQuery !== "wishlist" && (
            <span className="text-lg font-sans font-normal text-gray-500 block mt-1">
              Search results for "{searchQuery}"
            </span>
          )}
        </h1>
        <p className="text-xs text-gray-500 font-sans">
          Showing {filteredProducts.length} premium creations
        </p>
      </div>

      {/* Control Bar: Desktop sorting, Mobile filter trigger */}
      <div className="flex items-center justify-between border-y border-brand-clay/30 py-4 mb-8 bg-brand-clay/10 px-4">
        <button
          id="mobile-filter-trigger"
          onClick={() => setMobileFiltersOpen(true)}
          className="flex lg:hidden items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-brand-charcoal hover:text-brand-gold"
        >
          <Filter className="w-4 h-4" /> Filters & Sort
        </button>

        <div className="hidden lg:flex items-center gap-4 text-xs font-sans font-medium text-gray-500">
          <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
          <span>Refine designs to your personal fit.</span>
        </div>

        {/* Right Side: Quick Sort Selector */}
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-gray-400" />
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="bg-transparent border-none outline-none focus:ring-0 text-xs font-sans font-semibold text-brand-charcoal cursor-pointer"
          >
            <option value="recommended">Sort: Featured</option>
            <option value="newest">Sort: New Arrivals</option>
            <option value="price-low">Sort: Price (Low to High)</option>
            <option value="price-high">Sort: Price (High to Low)</option>
          </select>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT SIDEBAR FILTERS (Desktop) */}
        <aside id="desktop-filters-sidebar" className="hidden lg:block lg:col-span-3 space-y-8 pr-4 sticky top-28">
          
          {/* Active Filter Clear Bar */}
          {isFilterActive && (
            <div className="bg-[#5C131E]/5 p-4 border border-[#5C131E]/10 rounded-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-brand-maroon font-bold uppercase">
                  Active Refinements
                </span>
                <button
                  id="clear-all-filters"
                  onClick={handleClearFilters}
                  className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-gold hover:text-brand-maroon flex items-center gap-1 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" /> Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCategory && (
                  <span className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    {selectedCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory(null)} />
                  </span>
                )}
                {selectedSubCategory && (
                  <span className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    {selectedSubCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedSubCategory(null)} />
                  </span>
                )}
                {selectedSizes.map((s) => (
                  <span key={s} className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    Size: {s}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => toggleSize(s)} />
                  </span>
                ))}
                {selectedFabrics.map((f) => (
                  <span key={f} className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    {f}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFabric(f)} />
                  </span>
                ))}
                {selectedColors.map((c) => (
                  <span key={c} className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    Color: {c}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => toggleColor(c)} />
                  </span>
                ))}
                {priceRange < 16000 && (
                  <span className="bg-white px-2 py-1 text-[10px] text-brand-maroon border border-brand-clay flex items-center gap-1 rounded-sm">
                    &lt; PKR {priceRange.toLocaleString()}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setPriceRange(16000)} />
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Filter: Fabric Type */}
          <div className="border-b border-brand-clay/30 pb-6 text-left">
            <h4 className="text-xs font-mono font-bold text-brand-maroon uppercase tracking-widest mb-4">
              Fabric Type
            </h4>
            <div className="space-y-2.5">
              {FABRICS.map((fab) => (
                <label key={fab} className="flex items-center gap-3 cursor-pointer text-xs font-sans text-brand-charcoal hover:text-brand-gold select-none">
                  <input
                    type="checkbox"
                    checked={selectedFabrics.includes(fab)}
                    onChange={() => toggleFabric(fab)}
                    className="accent-brand-maroon w-4 h-4 rounded-sm border-brand-clay focus:ring-brand-gold"
                  />
                  <span>{fab} Collection</span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter: Size Selector */}
          <div className="border-b border-brand-clay/30 pb-6 text-left">
            <h4 className="text-xs font-mono font-bold text-brand-maroon uppercase tracking-widest mb-4">
              Size Selection
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {SIZES.map((size) => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`py-2 text-[11px] font-mono border rounded-sm transition-all focus:outline-none ${
                      isActive
                        ? "bg-brand-maroon border-brand-maroon text-[#FCFAF6] font-bold"
                        : "border-brand-clay hover:border-brand-gold text-brand-charcoal bg-transparent"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter: Colors Swatches */}
          <div className="border-b border-brand-clay/30 pb-6 text-left">
            <h4 className="text-xs font-mono font-bold text-brand-maroon uppercase tracking-widest mb-4">
              Color Palette
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map((col) => {
                const isActive = selectedColors.includes(col.name);
                return (
                  <button
                    key={col.name}
                    onClick={() => toggleColor(col.name)}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center transition-transform hover:scale-110 focus:outline-none ${
                      isActive ? "border-brand-gold scale-110 ring-2 ring-brand-gold/30" : "border-brand-clay"
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal" style={{ filter: "invert(1)" }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter: Price Range */}
          <div className="text-left pb-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-mono font-bold text-brand-maroon uppercase tracking-widest">
                Price Cap (PKR)
              </h4>
              <span className="text-xs font-sans font-bold text-brand-gold">
                Up to {priceRange.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="2000"
              max="16000"
              step="500"
              value={priceRange}
              onChange={(e) => {
                setPriceRange(parseInt(e.target.value));
                setPage(1);
              }}
              className="w-full accent-brand-gold cursor-pointer bg-brand-clay h-1 rounded"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1.5 font-mono">
              <span>PKR 2,000</span>
              <span>PKR 16,000</span>
            </div>
          </div>

        </aside>

        {/* RIGHT PRODUCTS LISTING GRID */}
        <main className="col-span-1 lg:col-span-9">
          {paginatedProducts.length > 0 ? (
            <>
              {/* Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-6">
                {paginatedProducts.map((product) => (
                  <div key={product.id}>
                    <ProductCard
                      product={product}
                      onProductClick={onProductClick}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onWishlistToggle={onWishlistToggle}
                    />
                  </div>
                ))}
              </div>

              {/* Dynamic Pagination Controls */}
              {totalPages > 1 && (
                <div className="mt-16 flex items-center justify-center gap-2 border-t border-brand-clay/30 pt-8">
                  <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border border-brand-clay text-xs font-sans font-bold uppercase tracking-wider text-brand-charcoal hover:border-brand-gold disabled:opacity-40 rounded-sm"
                  >
                    Prev Page
                  </button>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-brand-charcoal">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-8 h-8 rounded-full border text-xs flex items-center justify-center font-bold transition-all ${
                          page === i + 1
                            ? "bg-brand-gold border-brand-gold text-[#FCFAF6]"
                            : "border-brand-clay hover:border-brand-gold bg-transparent"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                    disabled={page === totalPages}
                    className="px-4 py-2 border border-brand-clay text-xs font-sans font-bold uppercase tracking-wider text-brand-charcoal hover:border-brand-gold disabled:opacity-40 rounded-sm"
                  >
                    Next Page
                  </button>
                </div>
              )}
            </>
          ) : (
            <div id="no-products-view" className="py-20 text-center space-y-4">
              <p className="text-brand-gold text-lg font-serif italic">
                No designs matched your current refinements.
              </p>
              <p className="text-xs text-gray-500 font-sans max-w-sm mx-auto">
                Try resetting sizes, raising your price cap, or broadening your keywords to explore Aisha Hanani's full portfolio.
              </p>
              <button
                id="reset-filter-btn"
                onClick={handleClearFilters}
                className="bg-brand-maroon hover:bg-brand-maroon-dark text-white text-[11px] font-sans font-semibold uppercase tracking-widest px-6 py-3 transition-colors rounded-sm"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>

      </div>

      {/* Slide-Up Filters Modal (Mobile Screen) */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black z-50 lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 bg-[#FCFAF6] z-50 max-h-[85vh] overflow-y-auto rounded-t-xl p-6 shadow-2xl flex flex-col lg:hidden text-left"
            >
              <div className="flex justify-between items-center border-b border-brand-clay pb-4 mb-6">
                <span className="font-serif font-semibold text-lg text-brand-charcoal">
                  Filter Portfolio
                </span>
                <button
                  id="mobile-close-filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-gray-400 hover:text-brand-maroon"
                >
                  <X className="w-5.5 h-5.5" />
                </button>
              </div>

              {/* Collapsed Filter Modules */}
              <div className="flex-1 space-y-6">
                
                {/* Fabric Category */}
                <div className="space-y-3">
                  <p className="text-[10px] font-mono font-bold text-brand-maroon uppercase tracking-widest">
                    FABRIC
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FABRICS.map((fab) => {
                      const isActive = selectedFabrics.includes(fab);
                      return (
                        <button
                          key={fab}
                          onClick={() => toggleFabric(fab)}
                          className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                            isActive
                              ? "bg-brand-gold border-brand-gold text-white font-bold"
                              : "border-brand-clay text-gray-600 bg-white"
                          }`}
                        >
                          {fab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="space-y-3">
                  <p className="text-[10px] font-mono font-bold text-brand-maroon uppercase tracking-widest">
                    SIZES
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {SIZES.map((size) => {
                      const isActive = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          onClick={() => toggleSize(size)}
                          className={`py-2 text-[11px] font-mono border rounded transition-all ${
                            isActive
                              ? "bg-brand-maroon border-brand-maroon text-[#FCFAF6] font-bold"
                              : "border-brand-clay text-brand-charcoal bg-white"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="space-y-3">
                  <p className="text-[10px] font-mono font-bold text-brand-maroon uppercase tracking-widest">
                    COLOR PALETTE
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {COLORS.map((col) => {
                      const isActive = selectedColors.includes(col.name);
                      return (
                        <button
                          key={col.name}
                          onClick={() => toggleColor(col.name)}
                          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform ${
                            isActive ? "border-brand-gold scale-105 ring-2 ring-brand-gold/30" : "border-brand-clay"
                          }`}
                          style={{ backgroundColor: col.hex }}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal" style={{ filter: "invert(1)" }} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Range Cap */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-mono font-bold text-brand-maroon uppercase tracking-widest">
                      PRICE CAP
                    </p>
                    <span className="text-xs font-sans font-bold text-brand-gold">
                      PKR {priceRange.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="16000"
                    step="500"
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-brand-gold cursor-pointer bg-brand-clay h-1 rounded"
                  />
                </div>

              </div>

              {/* Drawer Apply Buttons */}
              <div className="pt-6 border-t border-brand-clay flex gap-4 mt-8">
                <button
                  id="mobile-filters-reset"
                  onClick={handleClearFilters}
                  className="flex-1 py-3 border border-brand-clay text-xs font-sans font-bold uppercase tracking-wider text-brand-charcoal hover:border-brand-gold text-center"
                >
                  Clear All
                </button>
                <button
                  id="mobile-filters-apply"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 bg-brand-maroon text-[#FCFAF6] text-xs font-sans font-bold uppercase tracking-wider text-center hover:bg-brand-maroon-dark"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
