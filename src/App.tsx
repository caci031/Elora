import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Gem,
  BookOpen,
  Compass,
  Mail,
  Sparkles,
  Heart,
  Eye,
  Check,
  ShieldCheck,
  Award,
  Truck,
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { BestSellers } from './components/BestSellers';
import { OurStory } from './components/OurStory';
import { InternationalPresence } from './components/InternationalPresence';
import { TrackingSection } from './components/TrackingSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BlogArticleModal } from './components/BlogArticleModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ShippingPolicyPage, ReturnsPolicyPage } from './components/CustomerCarePages';
import { TermsSalePage, PrivacyCookiesPage } from './components/LegalPages';
import { Footer } from './components/Footer';

import { products } from './data/products';
import { Product, CartItem, Language, Category, BlogPost, PageTab } from './types';

const HASH_TO_TAB: Record<string, { tab: PageTab; sub?: 'story' | 'international' }> = {
  '#inici': { tab: 'home' },
  '#top': { tab: 'home' },
  '#cataleg': { tab: 'catalog' },
  '#collections': { tab: 'catalog' },
  '#botiga': { tab: 'catalog' },
  '#bestsellers': { tab: 'catalog' },
  '#qui-som': { tab: 'about', sub: 'story' },
  '#story': { tab: 'about', sub: 'story' },
  '#qui-som-internacional': { tab: 'about', sub: 'international' },
  '#international': { tab: 'about', sub: 'international' },
  '#seguiment': { tab: 'tracking' },
  '#tracking': { tab: 'tracking' },
  '#blog': { tab: 'blog' },
  '#contacte': { tab: 'contact' },
  '#contact': { tab: 'contact' },
  '#enviaments': { tab: 'shipping' },
  '#envios': { tab: 'shipping' },
  '#shipping': { tab: 'shipping' },
  '#devolucions': { tab: 'returns' },
  '#devoluciones': { tab: 'returns' },
  '#returns': { tab: 'returns' },
  '#condicions-venda': { tab: 'terms' },
  '#condiciones-venta': { tab: 'terms' },
  '#terms': { tab: 'terms' },
  '#privacitat-cookies': { tab: 'privacy' },
  '#privacidad-cookies': { tab: 'privacy' },
  '#privacy': { tab: 'privacy' },
};

const TAB_TO_HASH: Record<PageTab, string> = {
  home: '#inici',
  catalog: '#cataleg',
  about: '#qui-som',
  tracking: '#seguiment',
  blog: '#blog',
  contact: '#contacte',
  shipping: '#enviaments',
  returns: '#devolucions',
  terms: '#condicions-venda',
  privacy: '#privacitat-cookies',
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ca');
  const [activeTab, setActiveTab] = useState<PageTab>(() => {
    const mapped = HASH_TO_TAB[window.location.hash];
    return mapped ? mapped.tab : 'home';
  });
  const [aboutSubTab, setAboutSubTab] = useState<'story' | 'international'>(() => {
    const mapped = HASH_TO_TAB[window.location.hash];
    return mapped?.sub ?? 'story';
  });

  const [cart, setCart] = useState<CartItem[]>([
    {
      product: products[0],
      quantity: 1,
      selectedMetal: products[0].specs.metal,
      selectedSize: '12 (52 mm)',
    },
  ]);
  const [wishlist, setWishlist] = useState<Product[]>([products[1]]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [giftWrap, setGiftWrap] = useState(true);

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<Category>('all');
  const [homeAddedId, setHomeAddedId] = useState<string | null>(null);
  const [initialTrackingCode, setInitialTrackingCode] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      const mapped = HASH_TO_TAB[window.location.hash];
      if (mapped) {
        setActiveTab(mapped.tab);
        if (mapped.sub) setAboutSubTab(mapped.sub);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleTabChange = (tab: PageTab, subSection?: 'story' | 'international') => {
    setActiveTab(tab);
    if (tab === 'about') {
      setAboutSubTab(subSection ?? 'story');
    }
    const targetHash =
      tab === 'about' && subSection === 'international'
        ? '#qui-som-internacional'
        : TAB_TO_HASH[tab];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add to cart handler
  const handleAddToCart = (product: Product, metal?: string, size?: string) => {
    const resolvedMetal = metal || product.specs.metal;
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedMetal === resolvedMetal &&
          item.selectedSize === size
      );

      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      } else {
        return [
          ...prevCart,
          {
            product,
            quantity: 1,
            selectedMetal: resolvedMetal,
            selectedSize: size || (product.category === 'rings' ? '12 (52 mm)' : undefined),
          },
        ];
      }
    });
  };

  const handleHomeAddToCart = (product: Product) => {
    handleAddToCart(product);
    setHomeAddedId(product.id);
    setTimeout(() => setHomeAddedId(null), 1800);
  };

  // Update quantity in cart
  const handleUpdateQuantity = (
    productId: string,
    quantity: number,
    metal: string,
    size?: string
  ) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, metal, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.selectedMetal === metal &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove from cart
  const handleRemoveItem = (productId: string, metal: string, size?: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedMetal === metal &&
            item.selectedSize === size
          )
      )
    );
  };

  // Toggle wishlist
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSelectCategoryInCatalog = (
    category: 'rings' | 'necklaces' | 'earrings' | 'bracelets'
  ) => {
    setSelectedCategoryFilter(category);
    if (activeTab !== 'catalog') {
      handleTabChange('catalog');
      setTimeout(() => {
        const el = document.getElementById('bestsellers');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById('bestsellers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCheckout = (discount: number, gift: boolean) => {
    setDiscountPercent(discount);
    setGiftWrap(gift);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleDirectBuyNow = (product: Product) => {
    handleAddToCart(product);
    setIsCartOpen(true);
  };

  // Curated 4-piece showcase on Inici (one per jewelry category)
  const homeFeaturedProducts: Product[] = (
    ['rings', 'necklaces', 'earrings', 'bracelets'] as const
  )
    .map((cat) => products.find((p) => p.category === cat))
    .filter((p): p is Product => Boolean(p));

  const homeMaisonCards: {
    tab: PageTab;
    sub?: 'story' | 'international';
    eyebrow: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] =
    currentLang === 'es'
      ? [
          {
            tab: 'about',
            sub: 'story',
            eyebrow: '01 · Maison & Atelier',
            title: 'Quiénes Somos',
            desc: 'Nuestra filosofía artesanal, talleres europeos de alta joyería y presencia internacional.',
            icon: <Compass className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'tracking',
            eyebrow: '02 · Logística',
            title: 'Seguimiento',
            desc: 'Consulta en tiempo real la ubicación y entrega de tu envío asegurado.',
            icon: <Truck className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'blog',
            eyebrow: '03 · Journal & Guías',
            title: 'Blog Joyero',
            desc: 'Guías sobre oro sólido de 18 quilates, criterios GIA en diamantes y cuidado diario.',
            icon: <BookOpen className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'contact',
            eyebrow: '04 · Salones & Concierge',
            title: 'Contacto y Cita Privada',
            desc: 'Asesoramiento confidencial por correo y atención en Barcelona, París, Amberes y Milán.',
            icon: <Mail className="w-4 h-4 text-[#A8834F]" />,
          },
        ]
      : currentLang === 'en'
      ? [
          {
            tab: 'about',
            sub: 'story',
            eyebrow: '01 · Maison & Atelier',
            title: 'About Us',
            desc: 'Our craftsmanship heritage, European ateliers, and international salon network.',
            icon: <Compass className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'tracking',
            eyebrow: '02 · Logistics',
            title: 'Shipment Tracking',
            desc: 'Check the live status, courier location, and delivery date of your order.',
            icon: <Truck className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'blog',
            eyebrow: '03 · Journal & Guides',
            title: 'Jewelry Blog',
            desc: 'Expert insights on 18-karat solid gold, diamond grading, and heirloom care.',
            icon: <BookOpen className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'contact',
            eyebrow: '04 · Salons & Concierge',
            title: 'Contact & Appointments',
            desc: 'Confidential concierge consultations across Barcelona, Paris, Antwerp, and Milan.',
            icon: <Mail className="w-4 h-4 text-[#A8834F]" />,
          },
        ]
      : [
          {
            tab: 'about',
            sub: 'story',
            eyebrow: '01 · Maison & Atelier',
            title: 'Qui Som',
            desc: 'La nostra història d’orfebreria, tallers europeus i presència internacional.',
            icon: <Compass className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'tracking',
            eyebrow: '02 · Logística',
            title: 'Seguiment',
            desc: 'Consulta en temps real l’estat i la ubicació del teu enviament blindat.',
            icon: <Truck className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'blog',
            eyebrow: '03 · Journal & Guies',
            title: 'Blog d’Alta Joieria',
            desc: 'Articles sobre or de 18 quirats, selecció de diamants GIA i conservació de joies.',
            icon: <BookOpen className="w-4 h-4 text-[#A8834F]" />,
          },
          {
            tab: 'contact',
            eyebrow: '04 · Salons & Consergeria',
            title: 'Contacte i Cita Privada',
            desc: 'Atenció personalitzada per a encàrrecs i visites als salons de Barcelona i París.',
            icon: <Mail className="w-4 h-4 text-[#A8834F]" />,
          },
        ];

  const categoryQuickLinks: {
    id: 'rings' | 'necklaces' | 'earrings' | 'bracelets';
    label: string;
  }[] =
    currentLang === 'es'
      ? [
          { id: 'rings', label: 'Anillos' },
          { id: 'necklaces', label: 'Collares' },
          { id: 'earrings', label: 'Pendientes' },
          { id: 'bracelets', label: 'Pulseras' },
        ]
      : currentLang === 'en'
      ? [
          { id: 'rings', label: 'Rings' },
          { id: 'necklaces', label: 'Necklaces' },
          { id: 'earrings', label: 'Earrings' },
          { id: 'bracelets', label: 'Bracelets' },
        ]
      : [
          { id: 'rings', label: 'Anells' },
          { id: 'necklaces', label: 'Colliers' },
          { id: 'earrings', label: 'Arracades' },
          { id: 'bracelets', label: 'Polseres' },
        ];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1A1816] overflow-x-clip">
      {/* Top Bar Header with Tabs */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Main Tabbed Viewport */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div key="tab-home" className="animate-fadeIn">
            <Hero
              currentLang={currentLang}
              onDiscoverClick={() => handleTabChange('about', 'story')}
              onExploreBestSellers={() => {
                setSelectedCategoryFilter('all');
                handleTabChange('catalog');
              }}
            />

            {/* Featured Catalog Preview directly on Inici */}
            <section
              id="home-catalog-preview"
              className="py-14 lg:py-20 bg-[#FAFAF8] border-b border-[#E8E2D9]"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-2">
                      <Gem className="w-3.5 h-3.5 text-[#A8834F]" />
                      <span>
                        {currentLang === 'es'
                          ? 'Selección del Catálogo'
                          : currentLang === 'en'
                          ? 'Curated Catalog Preview'
                          : 'Selecció del Catàleg'}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1816] font-normal tracking-tight">
                      {currentLang === 'es'
                        ? 'Piezas Icónicas en Oro 18K'
                        : currentLang === 'en'
                        ? 'Signature 18K Gold Pieces'
                        : 'Peces Icòniques en Or 18K'}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#665E54] font-light">
                      {currentLang === 'es'
                        ? 'Un adelanto de las cuatro colecciones de ELORA listas para compra en línea.'
                        : currentLang === 'en'
                        ? 'A curated glimpse across our four fine-jewelry families ready for online order.'
                        : 'Una mostra representativa de les quatre col·leccions d’ELORA disponibles en línia.'}
                    </p>
                  </div>

                  {/* Quick Category Jump Links */}
                  <div className="flex flex-wrap items-center gap-2">
                    {categoryQuickLinks.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleSelectCategoryInCatalog(cat.id)}
                        className="px-3.5 py-2 bg-[#F4EFE6] hover:bg-[#1A1816] hover:text-[#FAF8F5] border border-[#DDD5C7] text-[11px] font-medium tracking-wider uppercase text-[#3A3530] transition-colors cursor-pointer"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4 Featured Catalog Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {homeFeaturedProducts.map((product) => {
                    const isWish = isInWishlist(product.id);
                    const isJustAdded = homeAddedId === product.id;

                    return (
                      <div
                        key={product.id}
                        className="group flex flex-col bg-white border border-[#EBE6DE] hover:border-[#BFAF9B] hover:shadow-[0_8px_24px_rgba(26,24,22,0.06)] transition-all duration-300"
                      >
                        <div
                          onClick={() => handleQuickView(product)}
                          className="relative aspect-square overflow-hidden bg-[#EFEAE2] cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name[currentLang]}
                            className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />

                          <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 text-[9px] font-semibold tracking-wider uppercase bg-white/90 backdrop-blur-sm text-[#1A1816] px-2 py-0.5 border border-[#E5DDD0]">
                            {product.categoryLabel[currentLang]}
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleWishlist(product);
                            }}
                            className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                              isWish
                                ? 'bg-[#A8834F] text-white shadow-md'
                                : 'bg-white/80 backdrop-blur-sm text-[#3A3530] hover:bg-white hover:text-[#A8834F]'
                            }`}
                            aria-label="Guardar a preferits"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isWish ? 'fill-current' : ''}`} />
                          </button>

                          <div className="hidden sm:flex absolute inset-x-2.5 bottom-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleQuickView(product);
                              }}
                              className="w-full py-2 px-2 bg-white/95 backdrop-blur-md text-[#1A1816] hover:bg-[#1A1816] hover:text-white text-[10px] font-medium tracking-widest uppercase flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Vista Ràpida</span>
                            </button>
                          </div>
                        </div>

                        <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between text-center space-y-2.5">
                          <div className="space-y-1">
                            <h3
                              onClick={() => handleQuickView(product)}
                              className="text-xs sm:text-sm font-medium text-[#1A1816] group-hover:text-[#A8834F] transition-colors cursor-pointer line-clamp-1"
                            >
                              {product.name[currentLang]}
                            </h3>
                            <p className="text-[11px] text-[#8C8276] line-clamp-1">
                              {product.specs.purity} · {product.specs.metal}
                            </p>
                            <div className="text-xs sm:text-sm font-semibold text-[#1A1816] tabular-nums pt-0.5">
                              €{product.price.toFixed(2).replace('.', ',')} EUR
                            </div>
                          </div>

                          <button
                            onClick={() => handleHomeAddToCart(product)}
                            className={`w-full py-2 px-2 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              isJustAdded
                                ? 'bg-[#386641] text-white'
                                : 'bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F]'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Afegit</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3 h-3 text-[#EADBCE]" />
                                <span>Comprar ara</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Full Catalog CTA */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-[#F4EFE6] border border-[#E2D8C9]">
                  <div className="flex items-center gap-3 text-center sm:text-left">
                    <Award className="w-5 h-5 text-[#A8834F] shrink-0 hidden sm:block" />
                    <div>
                      <span className="font-serif text-lg sm:text-xl text-[#1A1816] block">
                        {currentLang === 'es'
                          ? `Descubre las ${products.length} piezas del Catálogo Completo`
                          : currentLang === 'en'
                          ? `Browse All ${products.length} Pieces in the Full Catalog`
                          : `Descobreix les ${products.length} peces del Catàleg Complet`}
                      </span>
                      <span className="text-xs text-[#6B6358] font-light">
                        {currentLang === 'es'
                          ? 'Filtra por anillos, collares, pendientes o pulseras con entrega asegurada.'
                          : currentLang === 'en'
                          ? 'Filter by rings, necklaces, earrings, or bracelets with insured delivery.'
                          : 'Filtra per anells, colliers, arracades o polseres amb enviament assegurat.'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategoryFilter('all');
                      handleTabChange('catalog');
                    }}
                    className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                  >
                    <span>
                      {currentLang === 'es'
                        ? 'Ir al Catálogo'
                        : currentLang === 'en'
                        ? 'Open Full Catalog'
                        : 'Anar al Catàleg'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Atelier & Maison Highlights + Section Tabs Gateway on Inici */}
            <section className="py-14 lg:py-20 bg-[#FAFAF7]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Editorial Craftsmanship Strip */}
                <div className="bg-[#1A1816] text-[#FAF8F5] p-6 sm:p-10 border border-[#2D2A26] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.25em] text-[#EADBCE] uppercase">
                      <ShieldCheck className="w-4 h-4 text-[#A8834F]" />
                      <span>ELORA Atelier · Barcelona · París · Anvers · Milà</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#FAF8F5] text-balance">
                      "Elegància en cada detall. Joies creades per ser un tresor generacional."
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A89F93] font-light max-w-2xl leading-relaxed">
                      Cada peça d’ELORA neix en or massís de 18 quirats certificat (750/1000) amb diamants lliures de conflicte i acabat artesanal europeu.
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex lg:justify-end">
                    <button
                      onClick={() => handleTabChange('about', 'story')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#A8834F] text-[#EADBCE] hover:bg-[#A8834F] hover:text-white text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                    >
                      <span>La Nostra Història</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 3 Complementary Tab Cards */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-5">
                    <Sparkles className="w-3.5 h-3.5 text-[#A8834F]" />
                    <span>
                      {currentLang === 'es'
                        ? 'Explora las Secciones'
                        : currentLang === 'en'
                        ? 'Explore Further Sections'
                        : 'Més Seccions d’ELORA'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {homeMaisonCards.map((card) => (
                      <button
                        key={card.tab}
                        onClick={() => handleTabChange(card.tab, card.sub)}
                        className="group text-left p-6 bg-white border border-[#E5DDD0] hover:border-[#A8834F] hover:shadow-[0_8px_24px_rgba(26,24,22,0.06)] transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8C7355] font-medium">
                              {card.eyebrow}
                            </span>
                            {card.icon}
                          </div>
                          <h4 className="font-serif text-2xl text-[#1A1816] group-hover:text-[#A8834F] transition-colors">
                            {card.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#6B6358] font-light leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#1A1816] group-hover:text-[#A8834F] transition-colors pt-3 border-t border-[#F2ECE3]">
                          <span>
                            {currentLang === 'es'
                              ? 'Abrir pestaña'
                              : currentLang === 'en'
                              ? 'Open section'
                              : 'Obrir pestanya'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Unified Catalog Tab: 4 Families + Full Interactive Product Grid */}
        {activeTab === 'catalog' && (
          <div key="tab-catalog" className="animate-fadeIn">
            <Collections
              currentLang={currentLang}
              onSelectCategory={handleSelectCategoryInCatalog}
            />
            <BestSellers
              products={products}
              currentLang={currentLang}
              onAddToCart={(product) => handleAddToCart(product)}
              onQuickView={handleQuickView}
              onToggleWishlist={handleToggleWishlist}
              isInWishlist={isInWishlist}
              selectedCategoryFilter={selectedCategoryFilter}
              onSelectCategoryFilter={setSelectedCategoryFilter}
              onDirectBuyNow={handleDirectBuyNow}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div key="tab-about" className="animate-fadeIn">
            {/* Internal Sub-Tabs inside Qui Som */}
            <div className="bg-[#FAF8F4] border-b border-[#E8E2D9] py-4 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8C7355] uppercase">
                  {currentLang === 'es'
                    ? 'Maison ELORA · Quiénes Somos'
                    : currentLang === 'en'
                    ? 'Maison ELORA · About Us'
                    : 'Maison ELORA · Qui Som'}
                </span>

                <div
                  className="inline-flex p-1 bg-[#EBE5DB] border border-[#DDD5C7]"
                  role="tablist"
                  aria-label="Subseccions Qui Som"
                >
                  <button
                    role="tab"
                    aria-selected={aboutSubTab === 'story'}
                    onClick={() => handleTabChange('about', 'story')}
                    className={`px-3.5 sm:px-5 py-2 text-[11px] sm:text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer ${
                      aboutSubTab === 'story'
                        ? 'bg-[#1A1816] text-[#FAF8F5]'
                        : 'text-[#5C554B] hover:text-[#1A1816]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Nuestra Historia'
                      : currentLang === 'en'
                      ? 'Our Story'
                      : 'La Nostra Història'}
                  </button>
                  <button
                    role="tab"
                    aria-selected={aboutSubTab === 'international'}
                    onClick={() => handleTabChange('about', 'international')}
                    className={`px-3.5 sm:px-5 py-2 text-[11px] sm:text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer ${
                      aboutSubTab === 'international'
                        ? 'bg-[#1A1816] text-[#FAF8F5]'
                        : 'text-[#5C554B] hover:text-[#1A1816]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Presencia Internacional'
                      : currentLang === 'en'
                      ? 'International Presence'
                      : 'Presència Internacional'}
                  </button>
                </div>
              </div>
            </div>

            {aboutSubTab === 'story' ? (
              <OurStory currentLang={currentLang} />
            ) : (
              <InternationalPresence
                currentLang={currentLang}
                onOpenShipping={() => handleTabChange('shipping')}
                onOpenReturns={() => handleTabChange('returns')}
              />
            )}
          </div>
        )}

        {activeTab === 'tracking' && (
          <div key="tab-tracking" className="animate-fadeIn">
            <TrackingSection
              currentLang={currentLang}
              initialTrackingCode={initialTrackingCode}
              onOpenShipping={() => handleTabChange('shipping')}
              onOpenReturns={() => handleTabChange('returns')}
            />
          </div>
        )}

        {activeTab === 'blog' && (
          <div key="tab-blog" className="animate-fadeIn">
            <BlogSection
              currentLang={currentLang}
              onOpenArticle={(post) => setSelectedBlogPost(post)}
            />
          </div>
        )}

        {activeTab === 'contact' && (
          <div key="tab-contact" className="animate-fadeIn">
            <ContactSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'shipping' && (
          <div key="tab-shipping" className="animate-fadeIn">
            <ShippingPolicyPage
              currentLang={currentLang}
              onNavigate={(tab) => handleTabChange(tab)}
            />
          </div>
        )}

        {activeTab === 'returns' && (
          <div key="tab-returns" className="animate-fadeIn">
            <ReturnsPolicyPage
              currentLang={currentLang}
              onNavigate={(tab) => handleTabChange(tab)}
            />
          </div>
        )}

        {activeTab === 'terms' && (
          <div key="tab-terms" className="animate-fadeIn">
            <TermsSalePage
              currentLang={currentLang}
              onNavigate={(tab) => handleTabChange(tab)}
            />
          </div>
        )}

        {activeTab === 'privacy' && (
          <div key="tab-privacy" className="animate-fadeIn">
            <PrivacyCookiesPage
              currentLang={currentLang}
              onNavigate={(tab) => handleTabChange(tab)}
            />
          </div>
        )}
      </main>

      {/* Floating Quick Cart Access Button */}
      {cart.length > 0 && !isCartOpen && !isCheckoutOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 bg-[#1A1816]/95 hover:bg-[#A8834F] text-[#FAF8F5] border border-[#DDD3C2]/50 shadow-[0_8px_30px_rgba(0,0,0,0.25)] py-2.5 px-3.5 sm:px-4.5 flex items-center gap-2.5 transition-all duration-200 cursor-pointer active:scale-95 backdrop-blur-xs"
          aria-label="Veure cistella"
          title="Obrir cistella de compra"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4 text-[#EADBCE]" />
            <span className="absolute -top-1.5 -right-2 bg-[#A8834F] text-white text-[9px] font-bold px-1 rounded-full leading-tight">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>
          </div>
          <span className="text-xs font-medium tracking-wider uppercase">
            Cistella · €{cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2).replace('.', ',')}
          </span>
        </button>
      )}

      {/* Persistent Corporate Footer across all Tabs */}
      <Footer
        currentLang={currentLang}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      {/* Product Quick-View Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentLang={currentLang}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isInWishlist={isInWishlist}
      />

      {/* Blog Article Reader Modal */}
      <BlogArticleModal
        post={selectedBlogPost}
        isOpen={Boolean(selectedBlogPost)}
        onClose={() => setSelectedBlogPost(null)}
        currentLang={currentLang}
        products={products}
        onSelectProduct={handleQuickView}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={handleOpenCheckout}
        currentLang={currentLang}
      />

      {/* Wishlist Slide-Over Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onRemoveFromWishlist={(id) =>
          setWishlist((prev) => prev.filter((p) => p.id !== id))
        }
        onAddToCart={(p) => handleAddToCart(p)}
        currentLang={currentLang}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        discountPercent={discountPercent}
        giftWrap={giftWrap}
        currentLang={currentLang}
        onClearCart={handleClearCart}
        onTrackOrder={(code) => {
          setInitialTrackingCode(code);
          setIsCheckoutOpen(false);
          handleTabChange('tracking');
        }}
        onNavigatePolicy={(tab) => {
          setIsCheckoutOpen(false);
          handleTabChange(tab);
        }}
      />
    </div>
  );
}
