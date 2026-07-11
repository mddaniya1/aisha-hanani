import { Product, BlogItem } from "./types";

export const BRAND_NAME = "Aisha Hanani";

export const CATEGORIES = [
  "New In",
  "Ready to Wear",
  "Unstitched",
  "Sale",
  "Journal"
];

export const NAV_STRUCTURE = [
  {
    name: "New In",
    link: "/new-in",
    sections: [
      {
        title: "Latest Collections",
        items: [
          { name: "Sanam Cambric '26", type: "3 Piece" },
          { name: "Noreen Lawn Vol. I", type: "3 Piece" },
          { name: "Pret Solids '26", type: "Kurta" },
          { name: "Gold Dust Jacquard", type: "2 Piece" }
        ]
      },
      {
        title: "By Fabric",
        items: [
          { name: "Embroidered Cambric", type: "Cambric" },
          { name: "Luxury Lawn", type: "Lawn" },
          { name: "Printed Cottons", type: "Cotton" }
        ]
      }
    ],
    featuredImage: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    featuredText: "Zari-Embellished Ivory - Shop the Sanam Collection"
  },
  {
    name: "Ready to Wear",
    link: "/ready-to-wear",
    sections: [
      {
        title: "Essentials",
        items: [
          { name: "Single Kurta", type: "Kurta" },
          { name: "2 Piece Suits", type: "2 Piece" },
          { name: "3 Piece Suits", type: "3 Piece" }
        ]
      },
      {
        title: "Luxury Pret",
        items: [
          { name: "Embroidered Kurtas", type: "Kurta" },
          { name: "Silk Blend Suits", type: "3 Piece" },
          { name: "Festive Occasionwear", type: "3 Piece" }
        ]
      },
      {
        title: "Bottoms & More",
        items: [
          { name: "Tulip Shalwar", type: "Shalwar" },
          { name: "Straight Pants", type: "Pants" },
          { name: "Classic Dupattas", type: "Dupatta" }
        ]
      }
    ],
    featuredImage: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    featuredText: "Luxe Pastel Pret - Tailored Perfection"
  },
  {
    name: "Unstitched",
    link: "/unstitched",
    sections: [
      {
        title: "Luxury Unstitched",
        items: [
          { name: "Chiffon Dupatta Collection", type: "3 Piece" },
          { name: "Jacquard Luxury", type: "3 Piece" },
          { name: "Organza Border Lawn", type: "3 Piece" }
        ]
      },
      {
        title: "Casual Collections",
        items: [
          { name: "Solid Co-ords", type: "2 Piece" },
          { name: "Daily Prints", type: "Kurta" },
          { name: "Cambric Essentials", type: "2 Piece" }
        ]
      }
    ],
    featuredImage: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    featuredText: "Luxury Jacquard Unstitched - Weave Your Own Story"
  },
  {
    name: "Sale",
    link: "/sale",
    sections: [
      {
        title: "Flat Discounts",
        items: [
          { name: "Flat 20% Off", type: "Sale" },
          { name: "Flat 30% Off", type: "Sale" },
          { name: "Flat 50% Off", type: "Sale" }
        ]
      },
      {
        title: "Shop By Category",
        items: [
          { name: "Pret on Sale", type: "Ready to Wear" },
          { name: "Unstitched on Sale", type: "Unstitched" },
          { name: "Separates on Sale", type: "Pants" }
        ]
      }
    ],
    featuredImage: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    featuredText: "End of Season Sale - Up to 50% Off"
  },
  {
    name: "Journal",
    link: "/journal",
    sections: [
      {
        title: "Our Stories",
        items: [
          { name: "Fabric Care Guide", type: "Care" },
          { name: "Behind the Seams", type: "Story" },
          { name: "Heritage Weaves of Pakistan", type: "Heritage" }
        ]
      }
    ],
    featuredImage: "/src/assets/images/hero_campaign_banner_1783699863417.jpg",
    featuredText: "Heritage Meets Contemporary Design"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "ah-001",
    name: "Zari Aura Ivory Embroidered 3-Piece",
    price: 12900,
    salePrice: 9675,
    onSale: true,
    discountPercentage: 25,
    primaryImage: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    secondaryImage: "/src/assets/images/product_ivory_cambric_1783699879927.jpg", // We can apply beautiful CSS zoom on hover
    fabric: "Luxury Embroidered | Cambric",
    category: "Ready to Wear",
    subCategory: "Luxury Pret",
    productType: "3 Piece",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory White", hex: "#FCFAF6" },
      { name: "Soft Cream", hex: "#F3EFE0" }
    ],
    description: "An exquisite 3-piece cambric ensemble styled in ivory white with intricate gold zari threadwork. The kurta is framed with detailed hand-embroidery along the neckline and cuffs. Paired with a premium matching cambric tulip shalwar and a soft floral-print pure silk dupatta that cascades gracefully.",
    composition: "Kurtis & Shalwar: 100% Cotton Cambric; Dupatta: 100% Pure Silk",
    careInstructions: [
      "Dry clean recommended.",
      "Iron inside-out at moderate temperature.",
      "Do not bleach or tumble dry."
    ],
    inStock: true,
    isNew: true
  },
  {
    id: "ah-002",
    name: "Shehnai Crimson Jacquard 2-Piece",
    price: 9800,
    onSale: false,
    primaryImage: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    secondaryImage: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    fabric: "Premium Festive | Jacquard",
    category: "Ready to Wear",
    subCategory: "Essentials",
    productType: "2 Piece",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crimson Maroon", hex: "#5C131E" },
      { name: "Deep Ruby", hex: "#3F0B13" }
    ],
    description: "Make a striking statement in this deep crimson 2-piece suite. Crafted from premium woven self-jacquard fabric with shimmering gold tilla highlights. The straight silhouette shirt is adorned with hand-carved gold metal buttons on the collar, accompanied by straight-fit trousers featuring matching borders.",
    composition: "Shirt & Trouser: 100% Woven Jacquard cotton-blend",
    careInstructions: [
      "Hand wash cold separately.",
      "Dry in shade.",
      "Warm iron on reverse side."
    ],
    inStock: true,
    isNew: true
  },
  {
    id: "ah-003",
    name: "Firdaus Emerald Lace Kurta",
    price: 6500,
    salePrice: 4875,
    onSale: true,
    discountPercentage: 25,
    primaryImage: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    secondaryImage: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    fabric: "Embellished Lawn | Cotton",
    category: "Ready to Wear",
    subCategory: "Essentials",
    productType: "Kurta",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Emerald Green", hex: "#0F4C3A" },
      { name: "Forest Green", hex: "#082F24" }
    ],
    description: "A contemporary solid emerald green cotton lawn kurta, perfectly blended with romantic white floral lace inserts on the sleeves, hemline, and neckline. A loose-fit silhouette designed for ultimate elegance and everyday breathability.",
    composition: "100% Premium Cotton Lawn with imported cotton lace appliques",
    careInstructions: [
      "Gentle machine wash cold with light colors.",
      "Do not wring or squeeze.",
      "Iron on low-medium setting."
    ],
    inStock: true,
    isNew: false
  },
  {
    id: "ah-004",
    name: "Gul-Baag Pastel Rose 3-Piece",
    price: 14500,
    onSale: false,
    primaryImage: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    secondaryImage: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    fabric: "Intricate Organza | Lawn",
    category: "Ready to Wear",
    subCategory: "Luxury Pret",
    productType: "3 Piece",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Dusty Rose", hex: "#E0A899" },
      { name: "Blush Peach", hex: "#F3CBBF" }
    ],
    description: "An ethereal dusty rose pink ensemble featuring delicate white threadwork embroidery and sheer organza border panels. Comes complete with narrow raw-silk trousers and an exquisite, semi-translucent organza dupatta adorned with scalloped edges.",
    composition: "Shirt: 100% Cotton Lawn; Trouser: raw-silk blend; Dupatta: Pure Organza",
    careInstructions: [
      "Dry clean only.",
      "Store in a cotton garment bag.",
      "Iron with steam at low heat."
    ],
    inStock: true,
    isNew: true
  },
  {
    id: "ah-005",
    name: "Abeer Midnight Indigo Kurta",
    price: 5800,
    salePrice: 4060,
    onSale: true,
    discountPercentage: 30,
    primaryImage: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    secondaryImage: "/src/assets/images/product_emerald_kurta_1783699905107.jpg",
    fabric: "Digital Print | Lawn",
    category: "Sale",
    subCategory: "Essentials",
    productType: "Kurta",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Indigo Blue", hex: "#1D2D50" }
    ],
    description: "Deep, rich indigo blue kurta decorated with micro paisley motifs. Features hand-crafted loop neck buttons and keyhole detailing. Flattering straight-line cut, perfect for warm afternoon gatherings.",
    composition: "100% Pure Egyptian Cotton Lawn",
    careInstructions: [
      "Wash inside out.",
      "Use mild detergent.",
      "Iron on moderate hot setting."
    ],
    inStock: true,
    isNew: false
  },
  {
    id: "ah-006",
    name: "Heritage White Tulip Shalwar",
    price: 2900,
    onSale: false,
    primaryImage: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    secondaryImage: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    fabric: "Pure Cambric | Cotton",
    category: "Ready to Wear",
    subCategory: "Bottoms & More",
    productType: "Shalwar",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Crisp White", hex: "#FFFFFF" }
    ],
    description: "The quintessential Pakistani bottom. Our signature tulip-shaped shalwar is cut from high-density cambric cotton and beautifully finished with delicate white lace lining on the overlap curves. An indispensable basic.",
    composition: "100% Combed Cambric Cotton",
    careInstructions: [
      "Machine wash with whites.",
      "Starch lightly for structured drapes."
    ],
    inStock: true,
    isNew: false
  },
  {
    id: "ah-007",
    name: "Noor Organza Dupatta - Pastel Blush",
    price: 4200,
    onSale: false,
    primaryImage: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    secondaryImage: "/src/assets/images/product_rose_lawn_1783699921884.jpg",
    fabric: "Embroidered Silk | Organza",
    category: "Ready to Wear",
    subCategory: "Bottoms & More",
    productType: "Dupatta",
    sizes: ["Free Size"],
    colors: [
      { name: "Pastel Blush", hex: "#FCEAE6" }
    ],
    description: "Bring a touch of sheer luxury to any basic kurta with our Noor Organza Dupatta. Framed by hand-woven multi-color floral embroideries and scalloped silk finishings.",
    composition: "100% Pure Silk Organza",
    careInstructions: [
      "Dry clean only."
    ],
    inStock: true,
    isNew: false
  },
  {
    id: "ah-008",
    name: "Sanam Jacquard Unstitched 3-Piece",
    price: 11500,
    salePrice: 8050,
    onSale: true,
    discountPercentage: 30,
    primaryImage: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    secondaryImage: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    fabric: "Luxury Jacquard | Unstitched",
    category: "Unstitched",
    subCategory: "Luxury Unstitched",
    productType: "3 Piece",
    sizes: ["Unstitched"],
    colors: [
      { name: "Deep Ruby Maroon", hex: "#4A0E17" }
    ],
    description: "An unstitched luxury canvas comprising a self-jacquard shirt fabric (3m), coordinating solid cambric trouser fabric (2.5m), and a beautiful embellished jacquard gold tilla dupatta (2.5m). Complete with separate embroidered neck and sleeve borders.",
    composition: "Jacquard woven cotton-viscose threads; high-grade cambric cotton",
    careInstructions: [
      "Shrink fabrics separately before stitching.",
      "Dry clean recommended for dupatta."
    ],
    inStock: true,
    isNew: false
  }
];

export const BLOGS: BlogItem[] = [
  {
    id: "b-01",
    title: "The Art of Handwoven Zari: A Cultural Legacy",
    excerpt: "Exploring the intricate techniques of metallic thread weaving passed down through generations in Multan and Lahore.",
    content: "Zari weaving remains one of the most celebrated textile crafts in the Indian subcontinent. Traditionally composed of pure silver and gold threads, contemporary luxury brands like Aisha Hanani combine heritage handloom techniques with modern metallic blends to craft lightweight, breathable occasionwear. Each motif on our Jacquard is carved manually onto wooden stencil layouts, carrying hours of craftsmanship...",
    date: "June 24, 2026",
    image: "/src/assets/images/product_maroon_jacquard_1783699892075.jpg",
    category: "Heritage Weaves"
  },
  {
    id: "b-02",
    title: "Preserving Your Luxury Lawn: The Ultimate Fabric Care Guide",
    excerpt: "Step-by-step guidelines on washing, starching, and storing delicate lawn cotton and pure organza dupattas.",
    content: "High-quality lawn is lightweight, comfortable, and highly delicate. To ensure that your Aisha Hanani designer suites maintain their vibrant colors and lace structures over seasons, we recommend standard cold handwashing. Never wring delicate laces or pure organza panels; instead, press excess water with dry towels and iron at warm settings on the reverse side...",
    date: "May 18, 2026",
    image: "/src/assets/images/product_ivory_cambric_1783699879927.jpg",
    category: "Fabric Care"
  }
];
