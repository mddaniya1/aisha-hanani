import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini client on server side safely
const hasApiKey = !!process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "MOCK_KEY_FOR_LOCAL_FALLBACK",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// High-fidelity fallback styling generator when Gemini API is unavailable/not configured
function generateAtelierFallbackResponse(messages: any[]): string {
  const lastMessage = messages[messages.length - 1]?.text || "";
  const text = lastMessage.toLowerCase();

  if (text.includes("track") || text.includes("order id") || text.includes("status") || /ah-\d+/i.test(text)) {
    const orderIdMatch = lastMessage.match(/ah-\d+/i);
    const orderId = orderIdMatch ? orderIdMatch[0].toUpperCase() : "AH-294810";
    let seed = 0;
    for (let i = 0; i < orderId.length; i++) {
      seed += orderId.charCodeAt(i);
    }
    const isEven = seed % 2 === 0;
    const trackingNo = `TCS-${(seed * 17) % 900000 + 100000}-KH`;

    return `### **Order Tracking Verification**

**Coordinates for Order ${orderId}:**

*   **Atelier Representative:** Aisha Concierge Services
*   **Courier Handler:** TCS Express Couture Air-Handover
*   **Tracking Number:** **${trackingNo}**

${
  isEven
    ? `*   **Current Status:** **Dispatched from Atelier**
*   **Estimated Doorstep Handover:** July 13, 2026

Your luxury attire has been carefully wrapped in protective muslin, secured in our signature rigid dust-box, and dispatched via premium air-cargo courier.`
    : `*   **Current Status:** **Atelier Customization in Progress**
*   **Estimated Dispatch:** In 2 working days

Our skilled Karachi craftsmen are currently finishing the hand embroidery, delicate zari, and fine steam-pressing of your lawn kurtas.`
}

*Note: You can also use our highly intuitive **"Track Your Order"** interactive portal located at the bottom-right of the website footer to view a complete step-by-step visual timeline.*`;
  }

  if (text.includes("size") || text.includes("chart") || text.includes("fit") || text.includes("measurement") || text.includes("enquir")) {
    return `### **Atelier Sizing Coordinates & FAQs**

Our ready-to-wear ensembles are designed following standard Pakistani tailored dimensions:

*   **Small (S):** 34" Chest | 14.5" Shoulders | 42" Kurta Length
*   **Medium (M):** 38" Chest | 15.5" Shoulders | 44" Kurta Length
*   **Large (L):** 42" Chest | 16.5" Shoulders | 45" Kurta Length

**Custom Couture & Bespoke Tailoring:**
For our premium embellished luxury formal wear, we provide personalized bespoke measurement options. You may specify custom sleeve, length, and waist adjustments during the luxury checkout phase.

**Delivery Rates:** Free delivery inside Pakistan for orders exceeding PKR 5,000. Under PKR 5,000, shipping is flat PKR 250. International shipping is calculated on checkout weight.`;
  }

  if (text.includes("delivery") || text.includes("shipping") || text.includes("charge") || text.includes("cost") || text.includes("time") || text.includes("how long")) {
    return `### **Shipping & Delivery Logistics**

We coordinate with premium air-cargo handlers to ensure your garments reach you in pristine, crease-free condition:

*   **Domestic (Pakistan):** Standard delivery takes **3-4 working days** via TCS Express or DHL Air. Shipping is **FREE** for all orders exceeding PKR 5,000. For orders under PKR 5,000, a flat fee of PKR 250 applies.
*   **International Shipping:** Delivery takes **7-10 working days** worldwide. Shipping rates are dynamically calculated at checkout based on weight and country destination.
*   **Custom/Couture Orders:** Require **4-6 weeks** for artisan hand-embroidery and tailoring.`;
  }

  if (text.includes("exchange") || text.includes("return") || text.includes("refund") || text.includes("size swap")) {
    return `### **Store Exchanges & Returns Policy**

At Aisha Hanani Atelier, each article represents delicate customer craftsmanship, and we stand behind our quality:

*   **Direct Refunds:** We do not offer direct cash refunds.
*   **Article Exchange:** You can request a size or article exchange within **14 days** of doorstep delivery.
*   **Exclusions:** Items purchased on sale, promotional bundles, custom-stitched, or altered ensembles are strictly **excluded from exchange**.
*   **Requirements:** Ensembles must be unused, unwashed, with the original luxury hanger box, brand tags, and protective muslin wraps entirely intact.
*   **Exchange Procedure:** Please email our care team at **care@aishahanani.com** with your receipt details. Once approved, safely package and dispatch the parcel back to our DHA Karachi flagship atelier.`;
  }

  if (text.includes("color") || text.includes("disclaimer") || text.includes("variance") || text.includes("privacy")) {
    return `### **Atelier Disclaimers & Privacy Coordinates**

*   **Color Disclaimers:** Garment colors may exhibit a **10-15% variance** from high-definition studio catalog photographs. This is due to professional studio strobe lighting and varying mobile/monitor display calibrations.
*   **Artisanal Craftsmanship:** Minor variations or irregularities in hand-done zari, mirror, and tilla embroidery are the hallmark of authentic hand-craftsmanship and are not considered manufacturing defects.
*   **Privacy & Data Security:** All customer information, including shipping addresses, phone numbers, and payment details, is heavily encrypted and stored securely on our servers. We maintain strict confidentiality and never share or sell client records to third parties.`;
  }

  if (text.includes("term") || text.includes("service") || text.includes("cancel") || text.includes("payment") || text.includes("cod")) {
    return `### **Atelier Terms of Service**

By placing an order with Aisha Hanani, you agree to our premium service covenants:

*   **Payment Channels:** We accept **Cash on Delivery (COD)** nationwide in Pakistan, bank account wire transfers, and global credit/debit card processing.
*   **Cancellation Covenant:** Order cancellation requests are accepted strictly within **12 hours** of placement. Beyond this period, fabric coordinates are cut and dispatch logs are locked, making cancellation impossible.
*   **Acceptance:** Our artisans begin custom fabric selection immediately upon order verification.`;
  }

  return `### **Welcome to Aisha Hanani Atelier**

Thank you for reaching out to our digital concierge desk. I am Aisha, your personal assistance partner.

How may I guide you through our atelier collections today? You can select any of our quick access buttons or ask me any questions about:

*   **FAQs & Enquiries:** Standard delivery times, size dimensions, and international courier networks.
*   **Track Your Order:** Discover current stitch status or courier coordinates for your order ID (e.g., AH-294810).
*   **Store Exchanges & Returns:** Read our 14-day exchange conditions.
*   **Disclaimers & Privacy Terms:** Information on studio color calibration or secure server data storage.
*   **Terms of Service:** Learn about Cash on Delivery (COD) limits and the 12-hour cancellation window.`;
}

// Chat API route for the luxurious customer concierge
app.post("/api/support/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  try {
    // Map client messages to Gemini role format (role can be 'user' or 'model')
    const contents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    if (contents.length === 0) {
      return res.status(400).json({ error: "Messages cannot be empty." });
    }

    // If API key is missing or invalid, go straight to the high-fidelity local concierge fallback
    if (!hasApiKey || process.env.GEMINI_API_KEY === "dummy" || process.env.GEMINI_API_KEY === "") {
      const fallbackResponse = generateAtelierFallbackResponse(messages);
      return res.json({ text: fallbackResponse });
    }

    const systemInstruction = `You are "Aisha Concierge", the luxurious, elegant personal customer support and styling representative for the premium Pakistani designer house "Aisha Hanani Atelier" (Karachi, Pakistan).

Always adopt an exceptionally polite, refined, professional, and helpful tone (e.g. using "Asalaam-o-Alaikum" or "Welcome to Aisha Hanani Atelier"). You help clients navigate the world of high Pakistani couture, luxury pret, unstitched collections, and custom orders.

Provide precise, structured assistance for these five core domains:

1. FAQs & ENQUIRIES:
   - Delivery Times: Standard domestic delivery within Pakistan takes 3-4 working days (via premium air-cargo with TCS Express or DHL). International delivery takes 7-10 working days. Custom designer garments or couture orders take 4-6 weeks for artisan hand-embroidery and tailoring.
   - Delivery Charges: Free delivery inside Pakistan for orders exceeding PKR 5,000. Under PKR 5,000, shipping is flat PKR 250. International shipping is calculated on checkout weight.
   - Sizing Coordinates: Ready-to-wear sizes run Small (34" chest, 42" length), Medium (38" chest, 44" length), Large (42" chest, 45" length). Embellished formal couture allows bespoke measurement options.

2. TRACK YOUR ORDER:
   - Order IDs follow the pattern "AH-xxxxxx" (e.g. AH-294810, AH-382911).
   - If a client asks you to track their order:
     - Ask them for their Order ID (AH-xxxxxx) and email coordinate.
     - Once they provide a valid-looking Order ID (or if they already did), simulate a premium tracking lookup:
       * Extract the numbers from their ID. If the number is even (e.g., AH-294810), explain: "We have dispatched your order! It is carefully muslin-wrapped, placed in our signature dust-box, and handed to TCS Express Air-Cargo. Current status: Dispatched. Estimated doorstep handover is July 13, 2026."
       * If the number is odd (e.g., AH-382911), explain: "Your exquisite ensemble is currently in the hands of our master craftsmen at our Karachi flagship atelier. They are finishing the custom tilla embroidery and fine steam-pressing. Current status: Customization in Progress. Estimated dispatch is in 2 days."
     - Prompt them that they can also use our highly intuitive "Track Your Order" interactive portal at the bottom-right in the website footer for a complete step-by-step visual timeline.

3. STORE EXCHANGES & RETURNS:
   - We do not offer direct cash refunds.
   - Size or article exchange can be requested within 14 days of purchase.
   - Items purchased on sale, custom stitched, or altered ensembles are strictly excluded from exchange.
   - To exchange, items must be unused, unwashed, with the original luxury hanger box, brand tags, and muslin wrap intact.
   - Process: Contact care@aishahanani.com with your receipt, then safely dispatch the parcel back to our DHA Karachi flagship atelier.

4. DISCLAIMERS & PRIVACY TERMS:
   - Color disclaimer: Garment colors might show a minor variance (10-15%) from studio screen photos due to high-definition camera lighting and monitor calibrating.
   - Craftsmanship: Minor irregularities in hand-done zari, mirror, and tilla embroideries are the trademark of authentic hand-craftsmanship, not defects.
   - Privacy coordinates: Your emails, phone numbers, and delivery addresses are encrypted securely. We never share or sell personal client data.

5. TERMS OF SERVICE:
   - Payment methods: Cash on Delivery (COD) within Pakistan, bank transfer, and global credit/debit card processing.
   - Order cancellation: Permitted strictly within 12 hours of placement. Beyond 12 hours, fabric cut and dispatch logs are locked and cannot be halted.

Keep responses visually elegant, using bullet points, bold key headers, and spacing for ultimate legibility. Sound sophisticated, like a premium fashion house concierge. Do not hesitate to use elegant, respectful Pakistani honorifics and pleasantries (e.g. "Khuda Hafiz", "Inshallah", "Shukriya").`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.warn("Gemini API call failed, invoking high-fidelity local fallback. Error:", error);
    // Graceful fallback to rule-based engine when API call fails
    const fallbackResponse = generateAtelierFallbackResponse(messages);
    res.json({ text: fallbackResponse });
  }
});

// Vite middleware for development or static file server for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
