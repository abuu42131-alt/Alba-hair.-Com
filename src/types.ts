export type ProductRange = 'all' | 'femme' | 'homme' | 'bebe' | 'accessoires' | 'coffrets' | 'packs' | 'decouverte';

export type ProductCategory = 
  | 'all'
  | 'huiles'
  | 'masques'
  | 'shampoings'
  | 'serums'
  | 'cheveux-naturels'
  | 'anti-chute'
  | 'homme-barbe'
  | 'homme-cheveux'
  | 'bebe-doux'
  | 'accessoires-coiffure'
  | 'coffrets-decouverte';

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: ProductCategory;
  targetGamme: ProductRange;
  priceFcfa: number; // Price in FCFA (XOF)
  priceEur?: number; // Equivalent in EUR
  originalPriceFcfa?: number;
  description: string;
  longDescription: string;
  rating: number;
  reviewsCount: number;
  image: string;
  benefits: string[];
  ingredients: string[];
  usage: string;
  isBestseller?: boolean;
  isNew?: boolean;
  volume: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  verified: boolean;
  date: string;
  hairType: string;
  productName?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  beforeImg: string;
  afterImg: string;
  customerName: string;
  hairType: string;
  usedProducts: string[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  readTime: string;
  category: string;
  image: string;
  author: string;
  date: string;
  tags: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    description: string;
    categoryPreference: ProductCategory;
  }[];
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  paymentMethod: 'whatsapp' | 'card' | 'cod' | 'mobile_money';
  notes?: string;
}
