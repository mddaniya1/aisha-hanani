import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, Menu, X, User, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_NAME, NAV_STRUCTURE, PRODUCTS } from "../data";
import { Product } from "../types";

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  setSelectedCategory: (cat: string | null) => void;
  setSelectedSubCategory: (sub: string | null) => void;
  setSelectedProduct: (prod: Product | null) => void;
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  currentView,
  setView,
  setSelectedCategory,
  setSelectedSubCategory,
  setSelectedProduct,
  cartCount,
  wishlistCount,
  onCartClick,
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  // Scroll handler for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSelectedSubCategory(null);
    setSearchQuery("");
    setView("shop");
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubCategoryClick = (categoryName: string, subName: string) => {
    setSelectedCategory(categoryName);
    setSelectedSubCategory(subName);
    setSearchQuery("");
    setView("shop");
    setMobileMenuOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoClick = () => {
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setSearchQuery("");
    setView("home");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSelectedCategory(null);
      setSelectedSubCategory(null);
      setView("shop");
      setSearchOpen(false);
    }
  };

  const filteredSuggestions = searchQuery.trim()
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 4)
    : [];

  return (
    <>
      <header
        id="main-app-header"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isSticky
            ? "bg-[#FCFAF6]/95 backdrop-blur-md shadow-sm border-b border-brand-clay/40 py-2 sm:py-3"
            : "bg-[#FCFAF6] border-b border-brand-clay/20 py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Left on Desktop: Brand Identity Logo & Mobile Menu Trigger */}
          <div className="flex items-center gap-4 flex-none">
            {/* Left: Mobile Menu Trigger (Only visible on mobile) */}
            <div className="flex items-center gap-4 lg:hidden">
              <button
                id="mobile-menu-trigger"
                onClick={() => setMobileMenuOpen(true)}
                className="text-brand-charcoal hover:text-brand-gold p-1"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <button
                id="mobile-search-trigger"
                onClick={() => setSearchOpen(true)}
                className="text-brand-charcoal hover:text-brand-gold p-1"
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Premium Couture Logo */}
            <button
              id="brand-logo-home"
              onClick={handleLogoClick}
              className="text-lg sm:text-xl font-serif font-light italic tracking-[0.15em] uppercase text-brand-charcoal hover:text-brand-maroon duration-500 inline-block focus:outline-none text-left"
            >
              {BRAND_NAME}
              <span className="block text-[7px] tracking-[0.3em] font-sans font-medium text-brand-gold mt-0.5 uppercase opacity-60">
                Premium Couture
              </span>
            </button>
          </div>

          {/* Desktop Right Center: Navigation Items */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-7 flex-1 justify-end lg:mr-10">
            {NAV_STRUCTURE.map((item) => (
              <div
                key={item.name}
                className="relative py-2 group"
                onMouseEnter={() => {
                  setHoveredMenu(item.name);
                  setActiveMegaMenu(item.name);
                }}
                onMouseLeave={() => {
                  setHoveredMenu(null);
                  setActiveMegaMenu(null);
                }}
              >
                <button
                  onClick={() => handleNavClick(item.name)}
                  className={`text-[12px] font-sans font-medium uppercase tracking-[0.2em] transition-colors duration-200 flex items-center gap-1 py-1 relative ${
                    item.name === "Sale" ? "text-brand-maroon font-semibold border-b border-brand-maroon" : "text-brand-charcoal hover:text-brand-maroon"
                  }`}
                >
                  {item.name}
                  {item.sections && item.sections.length > 0 && (
                    <ChevronDown className="w-3 h-3 opacity-60" />
                  )}
                  {/* Underline indicators */}
                  <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-maroon scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                </button>

                {/* Desktop Mega Menu Dropdown */}
                <AnimatePresence>
                  {activeMegaMenu === item.name && item.sections && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute right-0 top-full pt-4 w-[750px] bg-[#FCFAF6] shadow-xl border border-brand-clay/60 z-50 p-8 grid grid-cols-12 gap-8 text-left rounded-sm"
                    >
                      {/* Left Side: Columns */}
                      <div className={`col-span-8 grid grid-cols-${Math.min(item.sections.length, 3)} gap-6`}>
                        {item.sections.map((sec) => (
                          <div key={sec.title} className="flex flex-col">
                            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-maroon border-b border-brand-clay/40 pb-2 mb-3">
                              {sec.title}
                            </h4>
                            <ul className="space-y-2">
                              {sec.items.map((subItem) => (
                                <li key={subItem.name}>
                                  <button
                                    onClick={() => handleSubCategoryClick(item.name, subItem.name)}
                                    className="text-[12px] text-gray-600 hover:text-brand-gold transition-colors duration-150 text-left w-full"
                                  >
                                    {subItem.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Right Side: Featured Banner */}
                      <div className="col-span-4 bg-[#F5F2EB] p-4 flex flex-col justify-between border-l border-brand-clay/40">
                        <div className="relative h-32 overflow-hidden mb-3 group/mega-img">
                          <img
                            src={item.featuredImage}
                            alt={item.featuredText}
                            className="w-full h-full object-cover group-hover/mega-img:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <p className="text-[11px] font-serif font-medium text-brand-charcoal leading-snug line-clamp-2">
                            {item.featuredText}
                          </p>
                          <button
                            onClick={() => handleNavClick(item.name)}
                            className="text-[10px] font-sans font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-maroon flex items-center gap-1 mt-2 transition-colors duration-150"
                          >
                            Explore Collection <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right: Functional Icons (Search, Account, Wishlist, Bag) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Desktop Search */}
            <button
              id="desktop-search-trigger"
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden lg:block text-brand-charcoal hover:text-brand-gold p-1.5 transition-colors duration-200"
              aria-label="Search Catalog"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Account Info */}
            <button
              id="user-account-trigger"
              onClick={() => {
                alert("Aisha Hanani Member Portal: You can login/register on checkout completion.");
              }}
              className="text-brand-charcoal hover:text-brand-gold p-1.5 transition-colors duration-200"
              aria-label="User Account"
            >
              <User className="w-4.5 h-4.5" />
            </button>

            {/* Wishlist */}
            <button
              id="wishlist-drawer-trigger"
              onClick={() => {
                setSelectedCategory(null);
                setSelectedSubCategory(null);
                setView("shop");
                setSearchQuery("wishlist"); // This acts as a filter query
                window.scrollTo({ top: 400, behavior: "smooth" });
              }}
              className="text-brand-charcoal hover:text-brand-gold p-1.5 transition-colors duration-200 relative"
              aria-label="Wishlist"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-brand-maroon rounded-full" />
              )}
            </button>

            {/* Shopping Cart Bag */}
            <button
              id="cart-drawer-trigger"
              onClick={onCartClick}
              className="text-brand-charcoal hover:text-brand-gold p-1.5 transition-colors duration-200 relative"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-ivory text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#FCFAF6]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Floating Overlay Search Bar Panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] sm:top-[80px] bg-[#FCFAF6] shadow-md border-b border-brand-clay z-30 p-4 sm:p-6"
          >
            <div className="max-w-3xl mx-auto relative">
              <form onSubmit={handleSearchSubmit} className="flex items-center border-b-2 border-brand-gold py-2">
                <Search className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Search Aisha Hanani designs... (e.g., Ivory, Maroon, Kurta)"
                  className="w-full text-sm sm:text-base bg-transparent border-none outline-none focus:ring-0 text-brand-charcoal placeholder-gray-400 font-sans"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  className="p-1 hover:text-brand-maroon"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Realtime Autocomplete search results list */}
              {filteredSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full bg-white shadow-xl mt-1 border border-brand-clay/30 max-h-80 overflow-y-auto rounded-b z-50 divide-y divide-brand-clay/10">
                  {filteredSuggestions.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => {
                        setSelectedProduct(prod);
                        setView("product-detail");
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="w-full p-3 flex items-center gap-3 hover:bg-brand-clay/10 text-left transition-colors"
                    >
                      <img
                        src={prod.primaryImage}
                        alt={prod.name}
                        className="w-10 h-12 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="text-[11px] font-mono tracking-wider text-brand-gold uppercase">{prod.fabric}</p>
                        <h5 className="text-[13px] font-serif font-medium text-brand-charcoal">{prod.name}</h5>
                        <p className="text-[12px] font-sans font-semibold text-brand-maroon mt-0.5">
                          PKR {prod.salePrice ? prod.salePrice.toLocaleString() : prod.price.toLocaleString()}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hamburger Drawer Menu (Mobile & Tablet) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[85%] max-w-[360px] bg-[#FCFAF6] z-50 flex flex-col p-6 shadow-2xl h-full overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-brand-clay pb-4 mb-4">
                <span className="font-serif font-bold text-lg tracking-widest text-brand-charcoal">
                  AISHA HANANI
                </span>
                <button
                  id="mobile-close-drawer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-brand-charcoal"
                >
                  <X className="w-5.5 h-5.5" />
                </button>
              </div>

              {/* Navigation Items (with Collapsible Subsections) */}
              <div className="flex-1 space-y-4">
                {NAV_STRUCTURE.map((item) => {
                  const hasSub = item.sections && item.sections.length > 0;
                  const isOpen = mobileAccordion === item.name;

                  return (
                    <div key={item.name} className="border-b border-brand-clay/20 pb-3">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            if (hasSub) {
                              setMobileAccordion(isOpen ? null : item.name);
                            } else {
                              handleNavClick(item.name);
                            }
                          }}
                          className={`text-sm font-sans font-medium uppercase tracking-[0.15em] text-left ${
                            item.name === "Sale" ? "text-brand-maroon font-semibold" : "text-brand-charcoal"
                          }`}
                        >
                          {item.name}
                        </button>
                        {hasSub && (
                          <button
                            onClick={() => setMobileAccordion(isOpen ? null : item.name)}
                            className="p-1"
                          >
                            <ChevronDown
                              className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {/* Collapsed subcategories lists */}
                      <AnimatePresence>
                        {isOpen && hasSub && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 mt-2 space-y-3 pt-1 border-l-2 border-brand-gold/30"
                          >
                            {item.sections.map((sec) => (
                              <div key={sec.title} className="space-y-1">
                                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-gold">
                                  {sec.title}
                                </p>
                                <div className="flex flex-col gap-1">
                                  {sec.items.map((subItem) => (
                                    <button
                                      key={subItem.name}
                                      onClick={() => handleSubCategoryClick(item.name, subItem.name)}
                                      className="text-xs text-gray-600 hover:text-brand-gold transition-colors py-1 text-left flex items-center justify-between"
                                    >
                                      <span>{subItem.name}</span>
                                      <ChevronRight className="w-3 h-3 opacity-40" />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Drawer Bottom Info */}
              <div className="pt-6 border-t border-brand-clay space-y-3">
                <p className="text-[10px] font-sans text-gray-400 tracking-widest text-center uppercase">
                  Flagship Atelier • Karachi, PK
                </p>
                <div className="flex justify-center gap-4 text-xs font-mono text-brand-gold">
                  <a href="mailto:info@aishahanani.com">info@aishahanani.com</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
