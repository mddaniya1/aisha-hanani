import React, { useState } from "react";
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, CheckCircle2, Printer } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "success">("cart");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [city, setCity] = useState("Karachi");
  const [paymentMethod, setPaymentMethod] = useState("cod"); // "cod" or "card"
  const [orderId, setOrderId] = useState("");

  // Subtotal calculations
  const subtotal = cartItems.reduce((acc, item) => {
    const currentPrice = item.product.salePrice || item.product.price;
    return acc + currentPrice * item.quantity;
  }, 0);

  const shippingCost = subtotal > 5000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + shippingCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !shippingAddress) {
      alert("Please complete all shipping coordinates prior to dispatch.");
      return;
    }
    const generatedId = `AH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setCheckoutStep("success");
  };

  const handleOrderReset = () => {
    onClearCart();
    setCheckoutStep("cart");
    setFullName("");
    setPhone("");
    setShippingAddress("");
    setCity("Karachi");
    onClose();
  };

  const handleDownloadInvoice = () => {
    const invoiceHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Invoice \${orderId} - Aisha Hanani Atelier</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;700&display=swap');
    
    body {
      font-family: 'Inter', sans-serif;
      background-color: #FCFAF6;
      color: #1A1A1A;
      margin: 0;
      padding: 40px 20px;
    }
    .invoice-card {
      max-width: 650px;
      margin: 0 auto;
      background-color: #FFFFFF;
      border: 1px solid #7D1A1A;
      padding: 40px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      position: relative;
    }
    .atelier-header {
      text-align: center;
      border-bottom: 2px double #7D1A1A;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .atelier-title {
      font-family: 'Playfair Display', serif;
      font-size: 28px;
      font-weight: bold;
      color: #7D1A1A;
      letter-spacing: 2px;
      margin: 0;
    }
    .atelier-subtitle {
      font-size: 10px;
      font-family: 'JetBrains Mono', monospace;
      color: #C19A6B;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin: 5px 0 0 0;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 30px;
      font-size: 13px;
    }
    .meta-box h4 {
      margin: 0 0 8px 0;
      font-family: 'Playfair Display', serif;
      color: #7D1A1A;
      border-bottom: 1px solid #F5F2EB;
      padding-bottom: 4px;
    }
    .meta-box p {
      margin: 4px 0;
      color: #4A4A4A;
      line-height: 1.4;
    }
    .table-title {
      font-family: 'Playfair Display', serif;
      font-size: 16px;
      color: #7D1A1A;
      margin-bottom: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
      font-size: 13px;
    }
    th {
      background-color: #F5F2EB;
      color: #7D1A1A;
      font-weight: 600;
      text-align: left;
      padding: 10px;
      border-bottom: 1px solid #7D1A1A;
    }
    td {
      padding: 12px 10px;
      border-bottom: 1px solid #F5F2EB;
      color: #333333;
    }
    .text-right {
      text-align: right;
    }
    .totals-area {
      float: right;
      width: 250px;
      font-size: 13px;
      margin-bottom: 40px;
    }
    .total-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      color: #4A4A4A;
    }
    .total-row.grand {
      font-weight: bold;
      color: #7D1A1A;
      font-size: 16px;
      border-top: 1px solid #7D1A1A;
      margin-top: 6px;
      padding-top: 8px;
    }
    .clear {
      clear: both;
    }
    .footer-note {
      text-align: center;
      border-top: 1px dashed #C19A6B;
      padding-top: 20px;
      margin-top: 20px;
      font-family: 'Playfair Display', serif;
      font-style: italic;
      color: #7D1A1A;
      font-size: 12px;
    }
    .stamp {
      border: 1px solid #C19A6B;
      color: #C19A6B;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 5px;
      display: inline-block;
      margin-top: 10px;
      border-radius: 4px;
    }
    .print-btn {
      display: block;
      width: 100%;
      max-width: 200px;
      margin: 30px auto 0 auto;
      background-color: #7D1A1A;
      color: #FFFFFF;
      border: none;
      padding: 12px;
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      text-align: center;
    }
    @media print {
      body {
        background-color: #FFFFFF;
        padding: 0;
      }
      .invoice-card {
        border: none;
        box-shadow: none;
        padding: 0;
      }
      .print-btn {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="invoice-card">
    <div class="atelier-header">
      <h1 class="atelier-title">AISHA HANANI</h1>
      <p class="atelier-subtitle">Premium Couture & Luxury Pret</p>
    </div>
    
    <div class="meta-grid">
      <div class="meta-box">
        <h4>Order Information</h4>
        <p><strong>Order ID:</strong> \${orderId}</p>
        <p><strong>Date:</strong> \${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p><strong>Payment Mode:</strong> \${paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Secure Card Payment'}</p>
        <p><strong>Status:</strong> Confirmed & Stitching</p>
      </div>
      <div class="meta-box">
        <h4>Shipping Coordinates</h4>
        <p><strong>Customer:</strong> \${fullName}</p>
        <p><strong>Phone:</strong> \${phone}</p>
        <p><strong>City:</strong> \${city}</p>
        <p><strong>Address:</strong> \${shippingAddress}</p>
      </div>
    </div>
    
    <h3 class="table-title">Ordered Ensembles</h3>
    <table>
      <thead>
        <tr>
          <th>Item Detailing</th>
          <th>Fabric</th>
          <th class="text-right">Qty</th>
          <th class="text-right">Unit Price</th>
          <th class="text-right">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        \${cartItems.map(item => {
          const activePrice = item.product.salePrice || item.product.price;
          return \`
            <tr>
              <td>
                <div style="font-weight: 600;">\${item.product.name}</div>
                <div style="font-size: 11px; color: #666; margin-top: 2px;">Size: \${item.selectedSize} | Color: \${item.selectedColor}</div>
              </td>
              <td>\${item.product.fabric}</td>
              <td class="text-right font-mono">\${item.quantity}</td>
              <td class="text-right font-mono">PKR \${activePrice.toLocaleString()}</td>
              <td class="text-right font-mono">PKR \${(activePrice * item.quantity).toLocaleString()}</td>
            </tr>
          \`;
        }).join('')}
      </tbody>
    </table>
    
    <div class="totals-area">
      <div class="total-row">
        <span>Subtotal:</span>
        <span class="font-mono">PKR \${subtotal.toLocaleString()}</span>
      </div>
      <div class="total-row">
        <span>Shipping Courier:</span>
        <span class="font-mono">\${shippingCost === 0 ? 'FREE' : \`PKR \${shippingCost.toLocaleString()}\`}</span>
      </div>
      <div class="total-row grand">
        <span>Grand Total:</span>
        <span class="font-mono">PKR \${total.toLocaleString()}</span>
      </div>
    </div>
    
    <div class="clear"></div>
    
    <div class="footer-note">
      <p>Thank you for choosing Aisha Hanani Atelier. Your premium garment is being crafted by our seasoned master tailors and artisans at our Karachi workshop.</p>
      <div class="stamp">Official Atelier Sealed Receipt</div>
    </div>
    
    <button class="print-btn" onclick="window.print()">Print Invoice</button>
  </div>
</body>
</html>
    `;

    const blob = new Blob([invoiceHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Aisha_Hanani_Invoice_\${orderId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed inset-y-0 right-0 w-[90%] max-w-[460px] bg-[#FCFAF6] z-50 flex flex-col shadow-2xl h-full border-l border-brand-clay/35 text-left"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-brand-clay flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-maroon" />
                <span className="font-serif font-bold text-lg text-brand-charcoal tracking-wider">
                  Your Shopping Bag
                </span>
                <span className="bg-brand-gold text-[#FCFAF6] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                  {cartItems.length}
                </span>
              </div>
              <button
                id="close-cart-drawer"
                onClick={onClose}
                className="p-1 text-brand-charcoal hover:text-brand-maroon transition-colors"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* MAIN INTERACTION STEP CONTAINER */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
              {checkoutStep === "cart" && (
                <>
                  {cartItems.length > 0 ? (
                    <div className="space-y-6">
                      {cartItems.map((item) => {
                        const activePrice = item.product.salePrice || item.product.price;
                        return (
                          <div
                            key={item.id}
                            className="flex gap-4 border-b border-brand-clay/30 pb-4 last:border-b-0"
                          >
                            <img
                              src={item.product.primaryImage}
                              alt={item.product.name}
                              className="w-16 h-20 object-cover border border-brand-clay/20 bg-brand-clay/10"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h4 className="text-xs font-serif font-semibold text-brand-charcoal tracking-wide line-clamp-1">
                                  {item.product.name}
                                </h4>
                                <p className="text-[10px] font-mono text-brand-gold uppercase tracking-wider mt-0.5">
                                  {item.product.fabric}
                                </p>
                                <p className="text-[11px] text-gray-500 mt-1">
                                  Size: <span className="font-mono font-bold text-brand-charcoal">{item.selectedSize}</span> • Accent: <span className="font-sans text-brand-charcoal font-semibold">{item.selectedColor}</span>
                                </p>
                              </div>

                              {/* Steppers & Remove */}
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center border border-brand-clay rounded-sm bg-white">
                                  <button
                                    onClick={() => onUpdateQty(item.id, Math.max(item.quantity - 1, 1))}
                                    className="px-2 py-0.5 text-brand-charcoal font-bold text-xs hover:bg-brand-clay/10"
                                  >
                                    -
                                  </button>
                                  <span className="px-3 py-0.5 text-[10px] font-mono font-bold border-x border-brand-clay">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                    className="px-2 py-0.5 text-brand-charcoal font-bold text-xs hover:bg-brand-clay/10"
                                  >
                                    +
                                  </button>
                                </div>

                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-sans font-bold text-brand-maroon">
                                    PKR {(activePrice * item.quantity).toLocaleString()}
                                  </span>
                                  <button
                                    onClick={() => onRemoveItem(item.id)}
                                    className="text-gray-400 hover:text-brand-maroon transition-colors"
                                    aria-label="Remove item"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div id="empty-cart-view" className="py-20 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-brand-clay/30 flex items-center justify-center mx-auto text-brand-gold">
                        <ShoppingBag className="w-5 h-5" />
                      </div>
                      <p className="text-brand-gold font-serif italic text-base">
                        Your bag is currently empty.
                      </p>
                      <p className="text-[11px] text-gray-400 max-w-xs mx-auto">
                        Explore our premium unstitched and Ready to Wear lawn collections to add luxury crafts to your cart.
                      </p>
                      <button
                        onClick={onClose}
                        className="bg-brand-maroon hover:bg-brand-maroon-dark text-[#FCFAF6] text-[11px] font-sans font-semibold uppercase tracking-widest px-6 py-3 rounded-sm transition-colors"
                      >
                        Start Shopping
                      </button>
                    </div>
                  )}
                </>
              )}

              {/* CHECKOUT SHIPPING FORM */}
              {checkoutStep === "form" && (
                <form onSubmit={handleCheckoutSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-brand-gold font-bold tracking-widest uppercase block">
                      Secure Dispatch Coordinates
                    </span>
                    <h3 className="text-base font-serif font-medium text-brand-charcoal">
                      Delivery Address
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white border border-brand-clay/80 focus:border-brand-gold p-3 text-xs font-sans outline-none rounded-sm"
                        placeholder="e.g. Ayesha Khan"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">
                        Contact Phone (Active Courier Notifications)
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full bg-white border border-brand-clay/80 focus:border-brand-gold p-3 text-xs font-sans outline-none rounded-sm"
                        placeholder="e.g. +92 300 1234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">
                        Shipping Destination Address
                      </label>
                      <textarea
                        required
                        rows={3}
                        className="w-full bg-white border border-brand-clay/80 focus:border-brand-gold p-3 text-xs font-sans outline-none rounded-sm resize-none"
                        placeholder="Apartment, House number, Lane name, Sector coordinates"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">
                          City
                        </label>
                        <select
                          className="w-full bg-white border border-brand-clay/80 focus:border-brand-gold p-3 text-xs font-sans outline-none rounded-sm"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                        >
                          <option value="Karachi">Karachi (Flagship Zone)</option>
                          <option value="Lahore">Lahore (Boutique Zone)</option>
                          <option value="Islamabad">Islamabad</option>
                          <option value="Faisalabad">Faisalabad</option>
                          <option value="Peshawar">Peshawar</option>
                          <option value="Multan">Multan</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">
                          Payment Mode
                        </label>
                        <select
                          className="w-full bg-white border border-brand-clay/80 focus:border-brand-gold p-3 text-xs font-sans outline-none rounded-sm"
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        >
                          <option value="cod">Cash on Delivery (COD)</option>
                          <option value="card">Visa/Mastercard (Secure)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("cart")}
                      className="flex-1 py-3.5 border border-brand-clay text-xs font-sans font-semibold uppercase tracking-wider text-brand-charcoal text-center"
                    >
                      Back to Bag
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-brand-maroon text-[#FCFAF6] text-xs font-sans font-bold uppercase tracking-wider text-center hover:bg-brand-maroon-dark"
                    >
                      Place COD Order
                    </button>
                  </div>
                </form>
              )}

              {/* SUCCESS PURCHASE RECEIPT */}
              {checkoutStep === "success" && (
                <div id="checkout-receipt-stage" className="text-center space-y-6 py-6">
                  <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-700">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-widest">
                      DISPATCH DISPATCHED SUCCESSFULLY
                    </p>
                    <h3 className="text-xl font-serif text-brand-charcoal font-medium">
                      Inshallah, Your Order is Confirmed!
                    </h3>
                    <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                      Thank you for choosing Aisha Hanani. We are compiling your luxury items at our flagship Karachi atelier.
                    </p>
                  </div>

                  {/* Branded Invoice Receipt */}
                  <div className="bg-[#F5F2EB] p-6 border border-brand-gold/20 rounded-sm text-left text-xs space-y-3 font-sans relative">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/[0.04] rounded-full pointer-events-none" />
                    
                    <div className="flex justify-between border-b border-brand-clay/40 pb-2">
                      <span className="font-bold text-brand-charcoal">RECEIPT ID:</span>
                      <span className="font-mono font-bold text-brand-maroon">{orderId}</span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-gray-500"><span className="font-semibold text-brand-charcoal">TO:</span> {fullName}</p>
                      <p className="text-gray-500"><span className="font-semibold text-brand-charcoal">PHONE:</span> {phone}</p>
                      <p className="text-gray-500"><span className="font-semibold text-brand-charcoal">CITY:</span> {city}</p>
                      <p className="text-gray-500"><span className="font-semibold text-brand-charcoal">ADDRESS:</span> {shippingAddress}</p>
                    </div>

                    <div className="border-t border-brand-clay/30 pt-2 space-y-1.5">
                      {cartItems.map((it) => (
                        <div key={it.id} className="flex justify-between text-gray-600 text-[11px]">
                          <span>{it.product.name} (x{it.quantity})</span>
                          <span>PKR {((it.product.salePrice || it.product.price) * it.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-brand-clay/50 pt-3 flex justify-between font-bold text-brand-charcoal text-sm">
                      <span>Total Invoice:</span>
                      <span className="text-brand-maroon">PKR {total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Download Invoice Action */}
                  <button
                    id="download-invoice-btn"
                    onClick={handleDownloadInvoice}
                    className="w-full bg-[#7D1A1A]/10 hover:bg-[#7D1A1A]/20 text-[#7D1A1A] border border-[#7D1A1A]/40 text-[11px] font-sans font-bold uppercase tracking-wider py-3 px-4 rounded-sm flex items-center justify-center gap-2 transition-all shadow-xs active:scale-[0.98] cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#7D1A1A]" /> Download Printable Receipt
                  </button>

                  <button
                    id="receipt-continue-shopping"
                    onClick={handleOrderReset}
                    className="bg-brand-maroon hover:bg-brand-maroon-dark text-[#FCFAF6] text-[11px] font-sans font-bold uppercase tracking-[0.2em] w-full py-4 transition-all rounded-sm shadow-md"
                  >
                    Continue Exploring
                  </button>
                </div>
              )}
            </div>

            {/* DRAWER FOOTER: PRICING BREAKDOWNS */}
            {checkoutStep === "cart" && cartItems.length > 0 && (
              <div className="p-6 border-t border-brand-clay bg-brand-clay/15 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-brand-charcoal">PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Standard Shipping Courier:</span>
                    <span className="font-semibold text-brand-charcoal">
                      {shippingCost === 0 ? "FREE" : `PKR ${shippingCost.toLocaleString()}`}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-[10px] text-brand-gold italic font-mono">
                      Add PKR {(5000 - subtotal).toLocaleString()} more to qualify for FREE Shipping.
                    </p>
                  )}
                  <div className="border-t border-brand-clay/40 pt-2 flex justify-between text-sm font-bold text-brand-charcoal">
                    <span>Subtotal Estimate:</span>
                    <span className="text-brand-maroon text-base">PKR {total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="cart-proceed-checkout"
                    onClick={() => setCheckoutStep("form")}
                    className="w-full bg-brand-maroon hover:bg-brand-maroon-dark text-[#FCFAF6] text-xs font-sans font-bold uppercase tracking-[0.25em] py-4 transition-all flex items-center justify-center gap-2 rounded-sm shadow-md hover:shadow-lg"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center justify-center gap-1.5 mt-3 text-gray-400 text-[10px] font-mono uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-brand-gold" /> Secure Cash-on-Delivery SSL Gate
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
