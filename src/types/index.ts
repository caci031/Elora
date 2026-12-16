export type Language = 'ca' | 'en' | 'es';

export type Category = 'all' | 'rings' | 'necklaces' | 'earrings' | 'bracelets';

export type PageTab =
  | 'home'
  | 'catalog'
  | 'about'
  | 'tracking'
  | 'blog'
  | 'contact'
  | 'shipping'
  | 'returns'
  | 'terms'
  | 'privacy';

export interface ShipmentRecord {
  tracking_code: string;
  client: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
}

export interface Product {
  id: string;
  name: {
    ca: string;
    en: string;
    es: string;
  };
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets';
  categoryLabel: {
    ca: string;
    en: string;
    es: string;
  };
  price: number;
  originalPrice?: number;
  image: string;
  secondaryImage?: string;
  materials: {
    ca: string;
    en: string;
    es: string;
  };
  description: {
    ca: string;
    en: string;
    es: string;
  };
  specs: {
    metal: string;
    stones: string;
    purity: string;
    certification: string;
  };
  isBestSeller?: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  swatches?: Array<'gold' | 'silver' | 'rose'>;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedMetal: string;
  selectedSize?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'bespoke' | 'appointment' | 'order' | 'press';
  city: string;
  message: string;
}

export type BlogCategory = 'all' | 'gold' | 'gemology' | 'care' | 'styling';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  goldsmithNote?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: Exclude<BlogCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  excerpt: Record<Language, string>;
  image: string;
  imageAlt: Record<Language, string>;
  isoDate: string;
  publishedDate: Record<Language, string>;
  readTime: Record<Language, string>;
  author: string;
  authorRole: Record<Language, string>;
  seoKeywords: Record<Language, string[]>;
  sections: Record<Language, BlogArticleSection[]>;
  relatedProductIds: string[];
  featured?: boolean;
}

