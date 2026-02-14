import creamSuit from "@/assets/products/cream-embroidered-suit.png";
import dustyRoseSuit from "@/assets/products/dusty-rose-suit.png";
import maroonBridalSuit from "@/assets/products/maroon-bridal-suit.png";
import blackKurtaMen from "@/assets/products/black-kurta-men.png";
import blackJodhpuriSuit from "@/assets/products/black-jodhpuri-suit.png";
import kidsBlueSet from "@/assets/products/kids-blue-set.png";
import kidsMaroonVelvet from "@/assets/products/kids-maroon-velvet.png";
import kidsFashionCollection from "@/assets/products/kids-fashion-collection.png";
import kidsOliveJacket from "@/assets/products/kids-olive-jacket-set.png";
import kidsBrooklynHoodie from "@/assets/products/kids-brooklyn-hoodie.png";
import greenSaree from "@/assets/products/green-banarasi-saree.jpg";
import blueLehenga from "@/assets/products/blue-lehenga.jpg";
import creamSherwani from "@/assets/products/cream-sherwani.jpg";
import whiteKurtaPajama from "@/assets/products/white-kurta-pajama.jpg";
import pinkLehenga from "@/assets/products/pink-lehenga.jpg";
import casualShirtSet from "@/assets/products/casual-shirt-set.jpg";
import floralKurti from "@/assets/products/floral-kurti.jpg";
import kidsLehengaPink from "@/assets/products/kids-lehenga-pink.jpg";
import maroonKurtaPajama from "@/assets/products/maroon-kurta-pajama.jpg";
import yellowAnarkali from "@/assets/products/yellow-anarkali.jpg";
import kidsBoysKurta from "@/assets/products/kids-boys-kurta.jpg";
import indoWesternJacket from "@/assets/products/indo-western-jacket.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  subcategory?: string;
  sizes: string[];
  colors?: string[];
  rating: number;
  reviews: number;
  badge?: "new" | "sale" | "trending" | "genz" | "bestseller";
  description: string;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "women", name: "Women", icon: "👗", count: 10 },
  { id: "men", name: "Men", icon: "👔", count: 10 },
  { id: "kids", name: "Kids", icon: "🧒", count: 10 },
  { id: "bridal", name: "Bridal", icon: "💍", count: 5 },
  { id: "festive", name: "Festive", icon: "✨", count: 5 },
  { id: "casual", name: "Casual", icon: "👕", count: 5 },
];

export const products: Product[] = [
  // ===== WOMEN =====
  {
    id: "p1", name: "Ivory Embroidered Organza Suit", price: 4999, originalPrice: 7999,
    image: creamSuit, images: [creamSuit, dustyRoseSuit, floralKurti],
    category: "women", subcategory: "Suits", sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Peach"], rating: 4.8, reviews: 124, badge: "bestseller",
    description: "Exquisite ivory organza suit with intricate floral embroidery, pearl detailing, and scallop hem. Perfect for festive occasions.", inStock: true,
  },
  {
    id: "p2", name: "Dusty Rose Embroidered Chiffon Suit", price: 5499, originalPrice: 8999,
    image: dustyRoseSuit, images: [dustyRoseSuit, creamSuit, yellowAnarkali],
    category: "women", subcategory: "Suits", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Dusty Rose", "Mauve"], rating: 4.7, reviews: 89, badge: "sale",
    description: "Elegant dusty rose chiffon suit with gold zari embroidery, pearl work, and matching dupatta.", inStock: true,
  },
  {
    id: "p11", name: "Peach Silk Anarkali Suit", price: 3999, originalPrice: 6499,
    image: dustyRoseSuit, images: [dustyRoseSuit, yellowAnarkali, creamSuit],
    category: "women", subcategory: "Anarkali", sizes: ["S", "M", "L", "XL"],
    colors: ["Peach", "Coral"], rating: 4.5, reviews: 73, badge: "sale",
    description: "Flowing peach silk anarkali with gold lace border work. Graceful and elegant for festive gatherings.", inStock: true,
  },
  {
    id: "p13", name: "Festive Gold Tissue Suit", price: 6499, originalPrice: 9999,
    image: creamSuit, images: [creamSuit, dustyRoseSuit, greenSaree],
    category: "women", subcategory: "Festive", sizes: ["S", "M", "L"],
    colors: ["Gold", "Champagne"], rating: 4.7, reviews: 86, badge: "new",
    description: "Luxurious gold tissue fabric suit with delicate embroidery. Radiate elegance at every celebration.", inStock: true,
  },
  {
    id: "p17", name: "Emerald Green Silk Suit", price: 5999, originalPrice: 8999,
    image: dustyRoseSuit, images: [dustyRoseSuit, greenSaree, floralKurti],
    category: "women", subcategory: "Silk Suits", sizes: ["S", "M", "L", "XL"],
    colors: ["Emerald", "Teal"], rating: 4.6, reviews: 134, badge: "trending",
    description: "Rich emerald green silk suit with contrast gold embroidery. A regal choice for evening events.", inStock: true,
  },
  {
    id: "p19", name: "Green Banarasi Silk Saree", price: 7999, originalPrice: 12999,
    image: greenSaree, images: [greenSaree, dustyRoseSuit, creamSuit],
    category: "women", subcategory: "Sarees", sizes: ["Free Size"],
    colors: ["Green", "Gold"], rating: 4.9, reviews: 215, badge: "bestseller",
    description: "Stunning green Banarasi silk saree with rich gold zari weaving. A masterpiece of traditional Indian craftsmanship.", inStock: true,
  },
  {
    id: "p20", name: "Yellow Festive Anarkali Gown", price: 4499, originalPrice: 6999,
    image: yellowAnarkali, images: [yellowAnarkali, dustyRoseSuit, pinkLehenga],
    category: "women", subcategory: "Anarkali", sizes: ["S", "M", "L", "XL"],
    colors: ["Yellow", "Mustard"], rating: 4.6, reviews: 98, badge: "new",
    description: "Radiant yellow anarkali gown with golden embroidery work. Perfect for haldi ceremonies and festive occasions.", inStock: true,
  },
  {
    id: "p21", name: "Floral Printed Kurti with Palazzo", price: 1999, originalPrice: 3499,
    image: floralKurti, images: [floralKurti, dustyRoseSuit, yellowAnarkali],
    category: "women", subcategory: "Kurtis", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Teal Floral", "Pink Floral"], rating: 4.4, reviews: 156, badge: "sale",
    description: "Vibrant floral printed cotton kurti with matching palazzo pants. Comfortable and stylish for everyday wear.", inStock: true,
  },
  {
    id: "p22", name: "Pink Bridal Lehenga Set", price: 16999, originalPrice: 24999,
    image: pinkLehenga, images: [pinkLehenga, blueLehenga, maroonBridalSuit],
    category: "women", subcategory: "Lehenga", sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Rose Gold"], rating: 4.8, reviews: 167, badge: "trending",
    description: "Gorgeous pink bridal lehenga with heavy gold zardozi work and net dupatta. A dream bridal ensemble.", inStock: true,
  },
  {
    id: "p23", name: "Lavender Georgette Saree", price: 3499, originalPrice: 5999,
    image: dustyRoseSuit, images: [dustyRoseSuit, greenSaree, creamSuit],
    category: "women", subcategory: "Sarees", sizes: ["Free Size"],
    colors: ["Lavender", "Lilac"], rating: 4.5, reviews: 78, badge: "new",
    description: "Delicate lavender georgette saree with sequin border and ready-made blouse. Effortless elegance.", inStock: true,
  },

  // ===== MEN =====
  {
    id: "p4", name: "Black Embroidered Kurta Set", price: 3499, originalPrice: 5499,
    image: blackKurtaMen, images: [blackKurtaMen, maroonKurtaPajama, whiteKurtaPajama],
    category: "men", subcategory: "Kurta Sets", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Black", "Navy"], rating: 4.6, reviews: 178, badge: "bestseller",
    description: "Sophisticated black kurta with subtle self-embroidery and matching churidar. Modern cut with traditional charm.", inStock: true,
  },
  {
    id: "p5", name: "Black Jodhpuri Suit with Gold Work", price: 8999, originalPrice: 13999,
    image: blackJodhpuriSuit, images: [blackJodhpuriSuit, indoWesternJacket, creamSherwani],
    category: "men", subcategory: "Formal", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Black"], rating: 4.9, reviews: 312, badge: "trending",
    description: "Premium black Jodhpuri suit featuring stunning gold eagle embroidery on the shoulder. A statement piece.", inStock: true,
  },
  {
    id: "p12", name: "Navy Embroidered Sherwani", price: 9999, originalPrice: 15999,
    image: blackKurtaMen, images: [blackKurtaMen, creamSherwani, indoWesternJacket],
    category: "men", subcategory: "Sherwani", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Navy", "Teal"], rating: 4.8, reviews: 201, badge: "trending",
    description: "Regal navy sherwani with intricate thread work and button detailing. The groom's perfect choice.", inStock: true,
  },
  {
    id: "p15", name: "Classic White Nehru Jacket", price: 2999, originalPrice: 4499,
    image: blackJodhpuriSuit, images: [blackJodhpuriSuit, whiteKurtaPajama, casualShirtSet],
    category: "men", subcategory: "Jackets", sizes: ["M", "L", "XL", "XXL"],
    colors: ["White", "Off-White"], rating: 4.3, reviews: 95, badge: "new",
    description: "Timeless Nehru jacket in classic white with subtle texture. Versatile for layering over kurtas.", inStock: true,
  },
  {
    id: "p24", name: "Cream & Gold Wedding Sherwani", price: 12999, originalPrice: 19999,
    image: creamSherwani, images: [creamSherwani, blackJodhpuriSuit, indoWesternJacket],
    category: "men", subcategory: "Sherwani", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Cream", "Gold"], rating: 4.9, reviews: 234, badge: "bestseller",
    description: "Magnificent cream sherwani with heavy gold zardozi embroidery. Brooch and chain included. The ultimate groom look.", inStock: true,
  },
  {
    id: "p25", name: "White Cotton Kurta Pajama", price: 1499, originalPrice: 2499,
    image: whiteKurtaPajama, images: [whiteKurtaPajama, blackKurtaMen, maroonKurtaPajama],
    category: "men", subcategory: "Kurta Pajama", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Off-White"], rating: 4.5, reviews: 287, badge: "sale",
    description: "Classic white cotton kurta pajama set. Breathable fabric, perfect for daily wear and pooja occasions.", inStock: true,
  },
  {
    id: "p26", name: "Maroon Silk Kurta Pajama", price: 2999, originalPrice: 4999,
    image: maroonKurtaPajama, images: [maroonKurtaPajama, blackKurtaMen, whiteKurtaPajama],
    category: "men", subcategory: "Kurta Pajama", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Maroon", "Wine"], rating: 4.7, reviews: 145, badge: "trending",
    description: "Rich maroon silk kurta with silver embroidery on collar and placket. Matching pajama included.", inStock: true,
  },
  {
    id: "p27", name: "Navy Indo-Western Jacket Set", price: 6999, originalPrice: 10999,
    image: indoWesternJacket, images: [indoWesternJacket, blackJodhpuriSuit, creamSherwani],
    category: "men", subcategory: "Indo-Western", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Navy", "Midnight Blue"], rating: 4.8, reviews: 167, badge: "new",
    description: "Modern navy Indo-western jacket with mandarin collar and pocket square. Perfect fusion of east meets west.", inStock: true,
  },
  {
    id: "p28", name: "Casual Linen Shirt & Chino Set", price: 1999, originalPrice: 3499,
    image: casualShirtSet, images: [casualShirtSet, whiteKurtaPajama, indoWesternJacket],
    category: "men", subcategory: "Casual", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Sky Blue", "Beige"], rating: 4.4, reviews: 198, badge: "sale",
    description: "Premium linen shirt with slim-fit chino pants. Relaxed weekend style with a polished look.", inStock: true,
  },
  {
    id: "p29", name: "Olive Green Pathani Suit", price: 2499, originalPrice: 3999,
    image: maroonKurtaPajama, images: [maroonKurtaPajama, whiteKurtaPajama, blackKurtaMen],
    category: "men", subcategory: "Pathani", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Olive", "Khaki"], rating: 4.5, reviews: 112, badge: "new",
    description: "Comfortable olive green pathani suit with side pockets and button details. Great for casual and semi-formal wear.", inStock: true,
  },

  // ===== KIDS =====
  {
    id: "p6", name: "Navy Blue Embroidered Kids Set", price: 1299, originalPrice: 1999,
    image: kidsBlueSet, images: [kidsBlueSet, kidsMaroonVelvet, kidsLehengaPink],
    category: "kids", subcategory: "Girls", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Navy Blue"], rating: 4.5, reviews: 67, badge: "new",
    description: "Adorable navy blue top and palazzo set with white embroidered scallop edges.", inStock: true,
  },
  {
    id: "p7", name: "Maroon Velvet Kurta Set - Kids", price: 1499, originalPrice: 2499,
    image: kidsMaroonVelvet, images: [kidsMaroonVelvet, kidsBoysKurta, kidsBlueSet],
    category: "kids", subcategory: "Traditional", sizes: ["1-2Y", "2-3Y", "3-4Y", "4-5Y"],
    colors: ["Maroon"], rating: 4.7, reviews: 93, badge: "sale",
    description: "Luxurious maroon velvet kurta with traditional embroidery patches and matching bottoms.", inStock: true,
  },
  {
    id: "p8", name: "Kids Fashion Collection - 8 Piece", price: 6999, originalPrice: 11999,
    image: kidsFashionCollection, images: [kidsFashionCollection, kidsOliveJacket, kidsBrooklynHoodie],
    category: "kids", subcategory: "Bundles", sizes: ["4-5Y", "5-6Y", "6-7Y", "7-8Y"],
    colors: ["Multicolor"], rating: 4.8, reviews: 45, badge: "genz",
    description: "Trendy 8-piece mix-and-match collection featuring argyle sweaters, fuzzy tops, wide-leg pants.", inStock: true,
  },
  {
    id: "p9", name: "Olive Corduroy Jacket & Jogger Set", price: 1799, originalPrice: 2999,
    image: kidsOliveJacket, images: [kidsOliveJacket, kidsBrooklynHoodie, kidsFashionCollection],
    category: "kids", subcategory: "Casual", sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Olive", "Khaki"], rating: 4.4, reviews: 58, badge: "new",
    description: "Stylish olive corduroy jacket with white tee and black jogger pants.", inStock: true,
  },
  {
    id: "p10", name: "Brooklyn Oversized Hoodie Set", price: 1599, originalPrice: 2499,
    image: kidsBrooklynHoodie, images: [kidsBrooklynHoodie, kidsOliveJacket, kidsFashionCollection],
    category: "kids", subcategory: "Streetwear", sizes: ["4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"],
    colors: ["Charcoal", "Black"], rating: 4.6, reviews: 112, badge: "genz",
    description: "Ultra-cool Brooklyn New York oversized hoodie with wide-leg denim jeans.", inStock: true,
  },
  {
    id: "p16", name: "Kids Denim & Hoodie Combo", price: 1899, originalPrice: 3199,
    image: kidsBrooklynHoodie, images: [kidsBrooklynHoodie, kidsOliveJacket, kidsFashionCollection],
    category: "kids", subcategory: "Combos", sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Grey", "Blue"], rating: 4.5, reviews: 78, badge: "genz",
    description: "Street-ready combo with oversized hoodie and relaxed wide-leg denims. Cool kid approved.", inStock: true,
  },
  {
    id: "p18", name: "Kids Party Wear Frock Set", price: 999, originalPrice: 1799,
    image: kidsBlueSet, images: [kidsBlueSet, kidsLehengaPink, kidsMaroonVelvet],
    category: "kids", subcategory: "Party Wear", sizes: ["2-3Y", "3-4Y", "4-5Y"],
    colors: ["Blue", "Pink"], rating: 4.3, reviews: 42, badge: "sale",
    description: "Charming party wear frock set with lace detailing and matching accessories.", inStock: true,
  },
  {
    id: "p30", name: "Kids Pink Festive Lehenga", price: 1999, originalPrice: 3499,
    image: kidsLehengaPink, images: [kidsLehengaPink, kidsBlueSet, kidsMaroonVelvet],
    category: "kids", subcategory: "Festive", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Pink", "Hot Pink"], rating: 4.8, reviews: 134, badge: "bestseller",
    description: "Adorable pink silk lehenga with gold embroidery for little princesses. Includes choli and dupatta.", inStock: true,
  },
  {
    id: "p31", name: "Boys Royal Blue Kurta Pajama", price: 1399, originalPrice: 2199,
    image: kidsBoysKurta, images: [kidsBoysKurta, kidsMaroonVelvet, kidsOliveJacket],
    category: "kids", subcategory: "Boys Ethnic", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Royal Blue", "Turquoise"], rating: 4.6, reviews: 89, badge: "new",
    description: "Regal royal blue silk kurta with silver embroidery and matching dhoti-style pajama. Perfect for weddings.", inStock: true,
  },
  {
    id: "p32", name: "Kids Casual T-Shirt & Shorts Set", price: 799, originalPrice: 1299,
    image: kidsOliveJacket, images: [kidsOliveJacket, kidsBrooklynHoodie, kidsFashionCollection],
    category: "kids", subcategory: "Casual", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Olive", "Navy", "Red"], rating: 4.2, reviews: 156, badge: "sale",
    description: "Comfortable cotton t-shirt and shorts set for everyday play. Easy wash and durable.", inStock: true,
  },

  // ===== BRIDAL =====
  {
    id: "p3", name: "Royal Maroon Bridal Ensemble", price: 14999, originalPrice: 22999,
    image: maroonBridalSuit, images: [maroonBridalSuit, pinkLehenga, blueLehenga],
    category: "bridal", subcategory: "Bridal Wear", sizes: ["S", "M", "L", "XL"],
    colors: ["Maroon", "Deep Red"], rating: 4.9, reviews: 256, badge: "trending",
    description: "Magnificent royal maroon bridal suit with heavy gold embroidery, stone work, and net dupatta.", inStock: true,
  },
  {
    id: "p14", name: "Red Bridal Lehenga Set", price: 18999, originalPrice: 29999,
    image: maroonBridalSuit, images: [maroonBridalSuit, blueLehenga, pinkLehenga],
    category: "bridal", subcategory: "Lehenga", sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Crimson"], rating: 5.0, reviews: 189, badge: "bestseller",
    description: "Stunning red bridal lehenga with heavy zardozi and sequin work. Make your big day unforgettable.", inStock: true,
  },
  {
    id: "p33", name: "Royal Blue Bridal Lehenga", price: 19999, originalPrice: 32999,
    image: blueLehenga, images: [blueLehenga, pinkLehenga, maroonBridalSuit],
    category: "bridal", subcategory: "Lehenga", sizes: ["S", "M", "L", "XL"],
    colors: ["Royal Blue", "Sapphire"], rating: 4.9, reviews: 178, badge: "new",
    description: "Breathtaking royal blue bridal lehenga with intricate gold zardozi embroidery and heavy net dupatta.", inStock: true,
  },
  {
    id: "p34", name: "Pink Designer Bridal Lehenga", price: 21999, originalPrice: 34999,
    image: pinkLehenga, images: [pinkLehenga, blueLehenga, maroonBridalSuit],
    category: "bridal", subcategory: "Lehenga", sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Blush"], rating: 4.8, reviews: 145, badge: "trending",
    description: "Dreamy pink designer bridal lehenga with gold stone work and matching blouse. A modern bride's dream.", inStock: true,
  },
  {
    id: "p35", name: "Groom's Ivory Sherwani Set", price: 15999, originalPrice: 24999,
    image: creamSherwani, images: [creamSherwani, blackJodhpuriSuit, indoWesternJacket],
    category: "bridal", subcategory: "Groom Wear", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Ivory", "Cream"], rating: 4.9, reviews: 198, badge: "bestseller",
    description: "Complete groom's ivory sherwani set with churidar, stole, and brooch. Heavy gold embroidery throughout.", inStock: true,
  },

  // ===== FESTIVE =====
  {
    id: "p36", name: "Festival Special Silk Saree", price: 4999, originalPrice: 7999,
    image: greenSaree, images: [greenSaree, dustyRoseSuit, yellowAnarkali],
    category: "festive", subcategory: "Sarees", sizes: ["Free Size"],
    colors: ["Green", "Magenta", "Orange"], rating: 4.7, reviews: 234, badge: "sale",
    description: "Rich silk saree perfect for Diwali, Navratri, and all festive celebrations. Gold zari border included.", inStock: true,
  },
  {
    id: "p37", name: "Festive Yellow Anarkali", price: 3999, originalPrice: 5999,
    image: yellowAnarkali, images: [yellowAnarkali, floralKurti, dustyRoseSuit],
    category: "festive", subcategory: "Anarkali", sizes: ["S", "M", "L", "XL"],
    colors: ["Yellow", "Gold"], rating: 4.6, reviews: 112, badge: "trending",
    description: "Vibrant yellow anarkali gown for haldi and mehndi celebrations. Embroidered with gold motifs.", inStock: true,
  },
  {
    id: "p38", name: "Men's Festive Kurta Collection", price: 2499, originalPrice: 3999,
    image: maroonKurtaPajama, images: [maroonKurtaPajama, whiteKurtaPajama, blackKurtaMen],
    category: "festive", subcategory: "Men's Festive", sizes: ["M", "L", "XL", "XXL"],
    colors: ["Maroon", "Gold", "Navy"], rating: 4.5, reviews: 167, badge: "bestseller",
    description: "Premium festive kurta in rich maroon silk with silver thread embroidery. Perfect for Diwali and Eid.", inStock: true,
  },
  {
    id: "p39", name: "Kids Festive Outfit Bundle", price: 2999, originalPrice: 4999,
    image: kidsBoysKurta, images: [kidsBoysKurta, kidsLehengaPink, kidsMaroonVelvet],
    category: "festive", subcategory: "Kids Festive", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Multicolor"], rating: 4.7, reviews: 89, badge: "new",
    description: "Complete festive outfit bundle for kids including kurta and accessories. Ready for celebrations.", inStock: true,
  },
  {
    id: "p40", name: "Couple's Festive Combo", price: 7999, originalPrice: 12999,
    image: creamSuit, images: [creamSuit, maroonKurtaPajama, dustyRoseSuit],
    category: "festive", subcategory: "Couple Combo", sizes: ["S/M", "M/L", "L/XL"],
    colors: ["Coordinated Sets"], rating: 4.8, reviews: 56, badge: "trending",
    description: "Matching couple's festive outfit combo. Her embroidered suit + His silk kurta in coordinating colors.", inStock: true,
  },

  // ===== CASUAL =====
  {
    id: "p41", name: "Cotton Printed Kurti Set", price: 1299, originalPrice: 2199,
    image: floralKurti, images: [floralKurti, yellowAnarkali, dustyRoseSuit],
    category: "casual", subcategory: "Women Casual", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Teal", "Blue", "Pink"], rating: 4.3, reviews: 289, badge: "sale",
    description: "Comfortable cotton printed kurti with palazzo. Perfect for daily wear and office.", inStock: true,
  },
  {
    id: "p42", name: "Men's Casual Linen Outfit", price: 1799, originalPrice: 2999,
    image: casualShirtSet, images: [casualShirtSet, whiteKurtaPajama, indoWesternJacket],
    category: "casual", subcategory: "Men Casual", sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Sky Blue"], rating: 4.4, reviews: 198, badge: "new",
    description: "Relaxed linen shirt with chino pants combo. Weekend-ready with effortless style.", inStock: true,
  },
  {
    id: "p43", name: "Kids Casual Everyday Set", price: 899, originalPrice: 1499,
    image: kidsOliveJacket, images: [kidsOliveJacket, kidsBrooklynHoodie, kidsFashionCollection],
    category: "casual", subcategory: "Kids Casual", sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Olive", "Grey", "Navy"], rating: 4.2, reviews: 234, badge: "sale",
    description: "Durable and comfortable kids everyday outfit set. Easy to wash, hard to wear out.", inStock: true,
  },
  {
    id: "p44", name: "Women's Denim & Kurti Fusion", price: 2299, originalPrice: 3799,
    image: floralKurti, images: [floralKurti, casualShirtSet, yellowAnarkali],
    category: "casual", subcategory: "Fusion Wear", sizes: ["S", "M", "L", "XL"],
    colors: ["Teal", "Mustard"], rating: 4.5, reviews: 145, badge: "genz",
    description: "Trendy fusion of western denim and Indian kurti. Stand out with this unique east-meets-west combo.", inStock: true,
  },
  {
    id: "p45", name: "Family Casual Sunday Set", price: 4999, originalPrice: 8499,
    image: casualShirtSet, images: [casualShirtSet, floralKurti, kidsOliveJacket],
    category: "casual", subcategory: "Family Combo", sizes: ["Mixed"],
    colors: ["Coordinated Pastels"], rating: 4.6, reviews: 67, badge: "new",
    description: "Matching family casual outfits for Sunday outings. Dad, Mom, and Kid coordinated looks.", inStock: true,
  },
];

export const getProductsByCategory = (categoryId: string): Product[] =>
  products.filter((p) => p.category === categoryId);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getFeaturedProducts = (): Product[] =>
  products.filter((p) => p.badge === "bestseller" || p.badge === "trending").slice(0, 6);

export const getSaleProducts = (): Product[] =>
  products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 8);

export const getGenZProducts = (): Product[] =>
  products.filter((p) => p.badge === "genz" || p.category === "kids").slice(0, 6);

export const getNewArrivals = (): Product[] =>
  products.filter((p) => p.badge === "new").slice(0, 8);
