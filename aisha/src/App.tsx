import React, { useState, useEffect } from "react";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedCollections from "./components/FeaturedCollections";
import ProductCarousel from "./components/ProductCarousel";
import PromoBlock from "./components/PromoBlock";
import ProductListingPage from "./components/ProductListingPage";
import ProductDetailPage from "./components/ProductDetailPage";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import NewsletterPopup from "./components/NewsletterPopup";
import SupportChatbot from "./components/SupportChatbot";
import { PRODUCTS } from "./data";
import { Product, CartItem } from "./types";

export default function App() {
  const [currentView, setView] = useState<string>("home"); // "home" | "shop" | "product-detail"
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Synchronize cart and wishlist state from localStorage
  useEffect(() => {
    const cachedCart = localStorage.getItem("ah_cart_session");
    const cachedWishlist = localStorage.getItem("ah_wishlist_session");

    if (cachedCart) {
      try {
        setCart(JSON.parse(cachedCart));
      } catch (e) {
        console.error("Cart hydration error: ", e);
      }
    }
    if (cachedWishlist) {
      try {
        setWishlist(JSON.parse(cachedWishlist));
      } catch (e) {
        console.error("Wishlist hydration error: ", e);
      }
    }
  }, []);

  // Dynamically update the document title based on the current view for better search indexing
  useEffect(() => {
    let title = "Aisha Hanani | Premium Couture & Luxury Pret";

    if (currentView === "home") {
      title = "Aisha Hanani | Premium Couture & Luxury Pret";
    } else if (currentView === "shop") {
      if (searchQuery.trim()) {
        title = `Aisha Hanani | Search Results for "${searchQuery}"`;
      } else if (selectedCategory) {
        if (selectedSubCategory) {
          title = `Aisha Hanani | ${selectedCategory} - ${selectedSubCategory}`;
        } else {
          title = `Aisha Hanani | Shop ${selectedCategory}`;
        }
      } else {
        title = "Aisha Hanani | Shop Ready to Wear";
      }
    } else if (currentView === "product-detail" && selectedProduct) {
      title = `Aisha Hanani | ${selectedProduct.title} - ${selectedProduct.category}`;
    }

    document.title = title;
  }, [currentView, selectedCategory, selectedSubCategory, selectedProduct, searchQuery]);

  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("ah_cart_session", JSON.stringify(updatedCart));
  };

  const saveWishlist = (updatedWishlist: Product[]) => {
    setWishlist(updatedWishlist);
    localStorage.setItem("ah_wishlist_session", JSON.stringify(updatedWishlist));
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: string, qty: number) => {
    const itemId = `${product.id}_${size}_${color}`;
    const existingIdx = cart.findIndex((item) => item.id === itemId);

    if (existingIdx > -1) {
      const updated = [...cart];
      updated[existingIdx].quantity += qty;
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        id: itemId,
        product,
        selectedSize: size,
        selectedColor: color,
        quantity: qty
      };
      saveCart([...cart, newItem]);
    }
    // Open cart drawer for instant feedback
    setCartOpen(true);
  };

  const handleUpdateQty = (itemId: string, newQty: number) => {
    const updated = cart.map((item) =>
      item.id === itemId ? { ...item, quantity: newQty } : item
    );
    saveCart(updated);
  };

  const handleRemoveItem = (itemId: string) => {
    const updated = cart.filter((item) => item.id !== itemId);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Wishlist toggle
  const handleWishlistToggle = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card click redirection!
    const isSaved = wishlist.some((p) => p.id === product.id);
    let updated: Product[];

    if (isSaved) {
      updated = wishlist.filter((p) => p.id !== product.id);
    } else {
      updated = [...wishlist, product];
    }
    saveWishlist(updated);
  };

  // Redirection helpers
  const handleProductCardClick = (product: Product) => {
    setSelectedProduct(product);
    setView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCollectionTileClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSelectedSubCategory(null);
    setSearchQuery("");
    setView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShopRedirectAll = () => {
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setSearchQuery("");
    setView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cartTotalItemsCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const wishlistIds = wishlist.map((p) => p.id);

  return (
    <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-charcoal selection:bg-brand-gold/35 selection:text-brand-charcoal relative">
      
      {/* 1. TOP BAR */}
      <TopBar />

      {/* 2. HEADER */}
      <Header
        currentView={currentView}
        setView={setView}
        setSelectedCategory={setSelectedCategory}
        setSelectedSubCategory={setSelectedSubCategory}
        setSelectedProduct={setSelectedProduct}
        cartCount={cartTotalItemsCount}
        wishlistCount={wishlist.length}
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* MAIN VIEWPORT BODY CONTAINER */}
      <div className="flex-grow">
        {currentView === "home" && (
          <div className="animate-fade-in">
            {/* 4. HERO SECTION */}
            <Hero onShopClick={handleShopRedirectAll} />

            {/* 5. FEATURED COLLECTIONS ROW */}
            <FeaturedCollections onCollectionClick={handleCollectionTileClick} />

            {/* 6. PRODUCT CAROUSEL - Top Picks / Bestsellers */}
            <ProductCarousel
              products={PRODUCTS.filter((p) => p.isNew || p.onSale)}
              onProductClick={handleProductCardClick}
              wishlistIds={wishlistIds}
              onWishlistToggle={handleWishlistToggle}
              onViewAllClick={handleShopRedirectAll}
            />

            {/* 7. PROMO / VALUE BLOCK */}
            <PromoBlock />
          </div>
        )}

        {currentView === "shop" && (
          <ProductListingPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSubCategory={selectedSubCategory}
            setSelectedSubCategory={setSelectedSubCategory}
            onProductClick={handleProductCardClick}
            wishlistIds={wishlistIds}
            onWishlistToggle={handleWishlistToggle}
            searchQuery={searchQuery}
          />
        )}

        {currentView === "product-detail" && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBackClick={() => setView("shop")}
            onAddToCart={handleAddToCart}
            wishlistIds={wishlistIds}
            onWishlistToggle={handleWishlistToggle}
            onRelatedProductClick={handleProductCardClick}
          />
        )}
      </div>

      {/* 10. CART / BAG DRAWERS */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 11. FOOTER */}
      <Footer />

      {/* 12. NEWSLETTER SIGNUP POPUP (HOME ONLY) */}
      {currentView === "home" && <NewsletterPopup />}

      {/* 13. DIGITAL CUSTOMER SUPPORT CHATBOT */}
      <SupportChatbot />
    </div>
  );
}

