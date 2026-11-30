import { Language } from '../types';

export interface Translations {
  announcement: string;
  brandTagline: string;
  nav: {
    collections: string;
    bestsellers: string;
    story: string;
    international: string;
    contact: string;
    boutiques: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    discoverBtn: string;
    exploreBtn: string;
    quoteBadge: string;
    scrollHint: string;
  };
  quote1: {
    main: string;
    sub: string;
  };
  collections: {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    rings: string;
    necklaces: string;
    earrings: string;
    bracelets: string;
    viewPieces: string;
    itemsCount: string;
  };
  bestsellers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addToCart: string;
    quickView: string;
    viewAllCatalog: string;
    filterAll: string;
    filterRings: string;
    filterNecklaces: string;
    filterEarrings: string;
    filterBracelets: string;
  };
  story: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    quote: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
  };
  international: {
    eyebrow: string;
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    capitalsTitle: string;
    antwerp: { city: string; role: string; desc: string };
    paris: { city: string; role: string; desc: string };
    milan: { city: string; role: string; desc: string };
    barcelona: { city: string; role: string; desc: string };
    expansionNotice: string;
    whiteGloveShipping: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    typeLabel: string;
    typeOptions: {
      bespoke: string;
      appointment: string;
      order: string;
      press: string;
    };
    cityLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sending: string;
    sentSuccess: string;
    directContact: string;
    emailDomain: string;
    conciergeHours: string;
    salonAddress: string;
  };
  cart: {
    title: string;
    empty: string;
    emptySub: string;
    startShopping: string;
    subtotal: string;
    shipping: string;
    freeShipping: string;
    giftWrap: string;
    giftWrapDesc: string;
    total: string;
    checkoutBtn: string;
    insuredNotice: string;
    promoPlaceholder: string;
    promoApply: string;
    promoApplied: string;
  };
  wishlist: {
    title: string;
    empty: string;
    emptySub: string;
    moveToCart: string;
  };
  modal: {
    selectMetal: string;
    selectSize: string;
    sizeGuide: string;
    addToCart: string;
    addedToCart: string;
    inStock: string;
    authenticity: string;
    craftDetails: string;
    metal: string;
    stones: string;
    purity: string;
    certificate: string;
  };
  checkout: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
    shippingInfo: string;
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    paymentMethod: string;
    creditCard: string;
    bankTransfer: string;
    conciergePayment: string;
    cardNumber: string;
    cardExp: string;
    cardCvc: string;
    placeOrder: string;
    processing: string;
    orderSuccess: string;
    orderNumber: string;
    orderNotice: string;
    close: string;
  };
  footer: {
    description: string;
    atelierNotice: string;
    linksTitle: string;
    servicesTitle: string;
    legalTitle: string;
    newsletterTitle: string;
    newsletterSub: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    rights: string;
    quotes: string[];
  };
}

export const translations: Record<Language, Translations> = {
  ca: {
    announcement: "Enviament gratuït i assegurat a tota Europa · Presentació en estoig de luxe ELORA fet a mà",
    brandTagline: "Timeless elegance, made to shine",
    nav: {
      collections: "Col·leccions",
      bestsellers: "Més Venuts",
      story: "La Nostra Història",
      international: "Presència Internacional",
      contact: "Contacte",
      boutiques: "Salons Privats",
    },
    hero: {
      eyebrow: "Maison de Joieria Fina · Alta Gama",
      title: "Elegància atemporal, feta per brillar",
      subtitle: "Creacions d'alta joieria en or massís de 18 quirats, diamants naturals seleccionats i pedres precioses. Un luxe discret concebut per ser admirat durant generacions.",
      discoverBtn: "Descobrir la Col·lecció",
      exploreBtn: "Peces Més Venudes",
      quoteBadge: "Jewelry that tells your story",
      scrollHint: "Explora la maison",
    },
    quote1: {
      main: "Elegància en cada detall.",
      sub: "Creades per ser un tresor etern.",
    },
    collections: {
      eyebrow: "Catàleg Exclusiu",
      title: "Les Quatre Col·leccions d'ELORA",
      subtitle: "Cada peça neix d'un equilibri meticulós entre les línies contemporànies i el saber fer de l'orfebreria d'alta escola.",
      all: "Totes les Peces",
      rings: "Anells",
      necklaces: "Colliers & Collars",
      earrings: "Arracades",
      bracelets: "Polseres",
      viewPieces: "Veure creacions",
      itemsCount: "peces úniques",
    },
    bestsellers: {
      eyebrow: "Peces Icòniques",
      title: "Els Més Venuts",
      subtitle: "Les joies favorites de les nostres clientes a Barcelona, París, Ginebra i Milà.",
      addToCart: "Afegir a la Cistella",
      quickView: "Vista Ràpida",
      viewAllCatalog: "Explorar tot el Catàleg",
      filterAll: "Tots",
      filterRings: "Anells",
      filterNecklaces: "Colliers",
      filterEarrings: "Arracades",
      filterBracelets: "Polseres",
    },
    story: {
      eyebrow: "Herència & Visió",
      title: "La Nostra Història",
      p1: "ELORA va néixer amb el desig d'oferir a la dona contemporània una joieria d'alta gamma autèntica, lliure de l'artifici del luxe convencional. Des del nostre atelier fundacional, concebem cada disseny com una oda a la feminitat serena, l'harmonia i la llum.",
      p2: "Treballem estretament amb mestres talladors de diamants a Anvers i tallers orfebres històrics a Milà, París i Barcelona. La nostra activitat combina creativitat pròpia amb col·laboracions internacionals d'elit per seleccionar metalls nobles certificats i gemmes amb ànima.",
      p3: "El nostre objectiu és consolidar ELORA com una maison de referència internacional: un refugi de luxe discret per a dones que valoren l'excel·lència artesanal tant en el seu dia a dia com en les grans solemnitats.",
      quote: "Descobreix la teva peça atemporal.",
      pillar1Title: "Or 18K Responsable",
      pillar1Desc: "Or groc, blanc i rosa de 18 quirats de procedència ètica certificada Fairmined i reciclatge d'alta puresa.",
      pillar2Title: "Diamants Certificats",
      pillar2Desc: "Gemmes naturals de puresa excepcional (VVS-VS) seleccionades amb certificat GIA o HRD sota el Procés Kimberley.",
      pillar3Title: "Artesania d'Autor",
      pillar3Desc: "Cada engastat, polit i acabat és dut a terme a mà per orfebres amb dècades de mestratge a Europa.",
    },
    international: {
      eyebrow: "Xarxa Europea d'Excel·lència",
      title: "Presència Internacional",
      subtitle: "Un pont d'artesania i bellesa entre els principals centres de l'alta joieria europea.",
      p1: "A ELORA col·laborem amb una xarxa selecta de proveïdors, gemmòlegs i tallers especialitzats arreu d'Europa. Aquesta sinergia transfronterera ens permet unir el millor coneixement del diamant, la fundició de metalls nobles i l'estil contemporani.",
      p2: "Actualment comercialitzem les nostres col·leccions a clients d'Espanya, França, Itàlia, Suïssa, Bèlgica, Alemanya i el Regne Unit, amb un pla d'expansió estratègica a salons privats internacionals.",
      capitalsTitle: "Eixos Creatius i Col·laboradors",
      antwerp: {
        city: "Anvers",
        role: "Tall & Certificació de Diamants",
        desc: "Selecció individualitzada de pedres brillants en col·laboració amb els mestres talladors més prestigiosos del barri del diamant.",
      },
      paris: {
        city: "París",
        role: "Inspiració & Alta Joieria",
        desc: "Saló privat per a clientes d'alta joieria i desenvolupament creatiu inspirat en la Place Vendôme.",
      },
      milan: {
        city: "Milà",
        role: "Orfebreria & Micro-Engastat",
        desc: "Treball fi d'or de 18k i orfebreria d'alta precisió en tallers històrics del districte de la moda milanès.",
      },
      barcelona: {
        city: "Barcelona",
        role: "Estudi Central & Atelier Principal",
        desc: "Seu creativa, disseny exclusiu de col·leccions i atenció al client al prestigiós Passeig de Gràcia.",
      },
      expansionNotice: "Pla d'expansió 2026-2027: Obertura de pop-ups i punts d'assessorament privat a Zúric, Londres i Mònaco.",
      whiteGloveShipping: "Transport blindat i assegurat al 100% per a cada comanda internacional amb missatgeria privada.",
    },
    contact: {
      eyebrow: "Atenció Personalitzada",
      title: "Contacte & Cita Privada",
      subtitle: "El nostre equip de consergeria estarà encantat d'atendre la teva petició, assessorar-te sobre una talla o concertar una cita al nostre saló.",
      formTitle: "Envia'ns un missatge",
      nameLabel: "Nom complet",
      namePlaceholder: "La teva identitat",
      emailLabel: "Correu electrònic",
      emailPlaceholder: "nom@domini.com",
      phoneLabel: "Telèfon (opcional)",
      phonePlaceholder: "+34 600 000 000",
      typeLabel: "Tipus de consulta",
      typeOptions: {
        bespoke: "Petició d'alta joieria a mida (Bespoke)",
        appointment: "Cita privada al saló (Barcelona / París)",
        order: "Informació sobre una comanda o peça",
        press: "Premsa & Col·laboracions internacionals",
      },
      cityLabel: "Ciutat de residència",
      messageLabel: "Com et podem ajudar?",
      messagePlaceholder: "Explica'ns el teu desig o la peça que busques...",
      sendBtn: "Sol·licitar Informació",
      sending: "Enviant...",
      sentSuccess: "Gràcies. La teva consulta ha estat transmesa a la nostra consergeria privada. Et contactarem en menys de 24 hores.",
      directContact: "Consergeria Directa",
      emailDomain: "concierge@elorajewelry.com",
      conciergeHours: "Dilluns a Dissabte: 10:00 - 19:30 CET",
      salonAddress: "Passeig de Gràcia 78, 08008 Barcelona",
    },
    cart: {
      title: "La Teva Cistella",
      empty: "La teva cistella és buida",
      emptySub: "Descobreix les nostres creacions d'alta joieria i troba la teva peça atemporal.",
      startShopping: "Descobrir Col·lecció",
      subtotal: "Subtotal",
      shipping: "Enviament",
      freeShipping: "Gratuït (Assegurat)",
      giftWrap: "Estoig de regal de cortesia",
      giftWrapDesc: "Inclou estoig lacat ELORA, cinta de seda i certificat d'autenticitat",
      total: "Total (IVA inclòs)",
      checkoutBtn: "Tramitar Comanda Segura",
      insuredNotice: "Totes les comandes es lliuren mitjançant transport blindat d'alta seguretat.",
      promoPlaceholder: "Codi de privilegi (p. ex. ELORA10)",
      promoApply: "Aplicar",
      promoApplied: "Descompte del 10% de benvinguda aplicat",
    },
    wishlist: {
      title: "Els Teus Preferits",
      empty: "No tens peces desades",
      emptySub: "Clica el cor de qualsevol joia per afegir-la als teus favorits.",
      moveToCart: "Afegir a la Cistella",
    },
    modal: {
      selectMetal: "Metall Noble:",
      selectSize: "Talla:",
      sizeGuide: "Guia de talles",
      addToCart: "Afegir a la Cistella",
      addedToCart: "Afegit a la cistella!",
      inStock: "Disponible per enviament immediat",
      authenticity: "Certificat d'autenticitat i puresa inclòs",
      craftDetails: "Detalls de l'obra:",
      metal: "Metall",
      stones: "Pedres",
      purity: "Puresa",
      certificate: "Certificat",
    },
    checkout: {
      title: "Comanda Segura",
      step1: "1. Enviament",
      step2: "2. Pagament",
      step3: "3. Confirmació",
      shippingInfo: "Dades de Lliurament Privat",
      fullName: "Nom i cognoms",
      address: "Adreça de lliurament",
      city: "Ciutat",
      postalCode: "Codi Postal",
      country: "País",
      paymentMethod: "Mètode de Pagament",
      creditCard: "Targeta de Crèdit / Dèbit (Visa, Mastercard, Amex)",
      bankTransfer: "Transferència Bancària Segura (Consergeria)",
      conciergePayment: "Pagament a la Cita Privada al Saló",
      cardNumber: "Número de targeta",
      cardExp: "MM/AA",
      cardCvc: "CVC",
      placeOrder: "Confirmar Comanda d'Alta Joieria",
      processing: "Verificant seguretat bancària...",
      orderSuccess: "Comanda Confirmada amb Èxit",
      orderNumber: "Referència de Comanda:",
      orderNotice: "Rebràs un correu de confirmació i seguiment amb missatger privat. Gràcies per confiar en ELORA.",
      close: "Tancar",
    },
    footer: {
      description: "Maison de joieria fina internacional fundada sobre els principis de l'elegància atemporal, l'artesania d'elit i el luxe discret.",
      atelierNotice: "Barcelona · París · Anvers · Milà",
      linksTitle: "Navegació",
      servicesTitle: "Serveis de Luxe",
      legalTitle: "Compromís Ètic",
      newsletterTitle: "Club Privat ELORA",
      newsletterSub: "Rep invitacions a estrenes de noves col·leccions i vendes privades.",
      newsletterPlaceholder: "El teu correu electrònic",
      newsletterBtn: "Subscriure's",
      rights: "Tots els drets reservats. Marques registrades d'alta joieria.",
      quotes: [
        "Jewelry that tells your story.",
        "Elegance in every detail.",
        "Made to be treasured.",
        "Discover your timeless piece."
      ],
    },
  },
  en: {
    announcement: "Complimentary insured delivery throughout Europe · Bespoke handcrafted ELORA gift packaging",
    brandTagline: "Timeless elegance, made to shine",
    nav: {
      collections: "Collections",
      bestsellers: "Best Sellers",
      story: "Our Story",
      international: "International Presence",
      contact: "Contact",
      boutiques: "Private Salons",
    },
    hero: {
      eyebrow: "High Jewelry Maison · Fine Craftsmanship",
      title: "Timeless elegance, made to shine",
      subtitle: "High-end jewelry creations handcrafted in solid 18-karat gold, certified natural diamonds, and rare gemstones. Quiet luxury designed to be cherished for generations.",
      discoverBtn: "Discover the Collection",
      exploreBtn: "Best-Selling Pieces",
      quoteBadge: "Jewelry that tells your story",
      scrollHint: "Explore the maison",
    },
    quote1: {
      main: "Elegance in every detail.",
      sub: "Made to be treasured.",
    },
    collections: {
      eyebrow: "Exclusive Catalog",
      title: "The Four ELORA Collections",
      subtitle: "Each design emerges from a delicate balance between contemporary silhouettes and historic European goldsmith mastery.",
      all: "All Creations",
      rings: "Rings",
      necklaces: "Necklaces",
      earrings: "Earrings",
      bracelets: "Bracelets",
      viewPieces: "View creations",
      itemsCount: "unique pieces",
    },
    bestsellers: {
      eyebrow: "Signature Creations",
      title: "Best Sellers",
      subtitle: "The most coveted pieces chosen by our clientele in Barcelona, Paris, Geneva, and Milan.",
      addToCart: "Add to Bag",
      quickView: "Quick View",
      viewAllCatalog: "Explore Complete Catalog",
      filterAll: "All",
      filterRings: "Rings",
      filterNecklaces: "Necklaces",
      filterEarrings: "Earrings",
      filterBracelets: "Bracelets",
    },
    story: {
      eyebrow: "Heritage & Vision",
      title: "Our Story",
      p1: "ELORA was born from a desire to offer modern women authentic high-end jewelry free from the noise of conventional luxury. From our founding atelier, we conceive each silhouette as an ode to feminine poise, harmony, and celestial light.",
      p2: "We collaborate closely with master diamond cutters in Antwerp and historic goldsmith workshops in Milan, Paris, and Barcelona. Our house unites proprietary design with international master artisans to handcraft noble metals and soul-stirring gems.",
      p3: "Our ambition is to cement ELORA as a premier international fine jewelry house: a quiet sanctuary of luxury for discerning women who value artisanal brilliance for everyday moments and life's defining milestones.",
      quote: "Discover your timeless piece.",
      pillar1Title: "Responsible 18K Gold",
      pillar1Desc: "18-karat yellow, white, and rose gold with Fairmined ethical certification and ultra-high-purity recycled alloys.",
      pillar2Title: "Certified Natural Diamonds",
      pillar2Desc: "Exceptional clarity gems (VVS-VS) selected under the Kimberley Process with GIA and HRD certificates.",
      pillar3Title: "Master Craftsmanship",
      pillar3Desc: "Every claw setting, bezel mount, and mirror polish is performed by European goldsmiths with decades of expertise.",
    },
    international: {
      eyebrow: "European Network of Excellence",
      title: "International Presence",
      subtitle: "A bridge of craftsmanship and grace uniting Europe's legendary capitals of fine jewelry.",
      p1: "At ELORA, we work hand in hand with a curated network of suppliers, gemologists, and specialized ateliers across Europe. This cross-border alliance combines legendary diamond cutting, precision metal casting, and modern feminine aesthetics.",
      p2: "We currently cater to clients across Spain, France, Italy, Switzerland, Belgium, Germany, and the United Kingdom, alongside strategic plans for private salon appointments internationally.",
      capitalsTitle: "Creative Hubs & Atelier Partners",
      antwerp: {
        city: "Antwerp",
        role: "Diamond Cutting & Grading",
        desc: "Individual diamond selection in close partnership with master cutters in the historic Diamond District.",
      },
      paris: {
        city: "Paris",
        role: "Haute Joaillerie Inspiration",
        desc: "Private showroom consultations and artistic development informed by Place Vendôme traditions.",
      },
      milan: {
        city: "Milan",
        role: "Goldsmithing & Micro-Pavé",
        desc: "Exquisite 18k gold finishing and micro-pavé stone setting in historic Milanese jewelry ateliers.",
      },
      barcelona: {
        city: "Barcelona",
        role: "Headquarters & Central Atelier",
        desc: "Design studio, flagship salon, and client concierge along the prestigious Passeig de Gràcia.",
      },
      expansionNotice: "2026-2027 Expansion: Private consultation salons opening in Zurich, London, and Monaco.",
      whiteGloveShipping: "100% insured armored courier transit for all international orders with discreet tracking.",
    },
    contact: {
      eyebrow: "Personalized Concierge",
      title: "Contact & Private Appointment",
      subtitle: "Our private concierge team is at your disposal for bespoke jewelry commissions, sizing advice, or booking a salon consultation.",
      formTitle: "Send an Inquiry",
      nameLabel: "Full Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@domain.com",
      phoneLabel: "Phone (optional)",
      phonePlaceholder: "+34 600 000 000",
      typeLabel: "Inquiry Type",
      typeOptions: {
        bespoke: "Bespoke High Jewelry Commission",
        appointment: "Private Salon Appointment (Barcelona / Paris)",
        order: "Order or Sizing Inquiry",
        press: "Press & International Partnerships",
      },
      cityLabel: "City of Residence",
      messageLabel: "How may we assist you?",
      messagePlaceholder: "Share your vision or the heirloom you are looking for...",
      sendBtn: "Send Inquiry",
      sending: "Sending...",
      sentSuccess: "Thank you. Your request has been received by our private concierge. We will respond within 24 hours.",
      directContact: "Direct Concierge",
      emailDomain: "concierge@elorajewelry.com",
      conciergeHours: "Monday to Saturday: 10:00 - 19:30 CET",
      salonAddress: "Passeig de Gràcia 78, 08008 Barcelona",
    },
    cart: {
      title: "Your Shopping Bag",
      empty: "Your bag is currently empty",
      emptySub: "Explore our fine jewelry collections and discover your signature piece.",
      startShopping: "Discover Collections",
      subtotal: "Subtotal",
      shipping: "Shipping",
      freeShipping: "Complimentary (Insured)",
      giftWrap: "Complimentary luxury gift box",
      giftWrapDesc: "Includes bespoke ELORA lacquered box, silk ribbon, and certificate of origin",
      total: "Total (VAT included)",
      checkoutBtn: "Proceed to Secure Checkout",
      insuredNotice: "Every order is transported by specialized high-security courier.",
      promoPlaceholder: "Privilege code (e.g. ELORA10)",
      promoApply: "Apply",
      promoApplied: "10% Welcome privilege applied",
    },
    wishlist: {
      title: "Saved Pieces",
      empty: "No saved items yet",
      emptySub: "Click the heart icon on any jewelry item to save it to your wishlist.",
      moveToCart: "Move to Bag",
    },
    modal: {
      selectMetal: "Precious Metal:",
      selectSize: "Size:",
      sizeGuide: "Ring size guide",
      addToCart: "Add to Bag",
      addedToCart: "Added to Bag!",
      inStock: "In stock for immediate dispatch",
      authenticity: "Certificate of authenticity & purity included",
      craftDetails: "Craftsmanship & Specifications:",
      metal: "Metal",
      stones: "Stones",
      purity: "Purity",
      certificate: "Certificate",
    },
    checkout: {
      title: "Secure Checkout",
      step1: "1. Delivery",
      step2: "2. Payment",
      step3: "3. Confirmation",
      shippingInfo: "Private Delivery Details",
      fullName: "Full Name",
      address: "Delivery Address",
      city: "City",
      postalCode: "Postal Code",
      country: "Country",
      paymentMethod: "Payment Method",
      creditCard: "Credit / Debit Card (Visa, Mastercard, Amex)",
      bankTransfer: "Secure Wire Transfer (Concierge)",
      conciergePayment: "Payment Upon Private Salon Appointment",
      cardNumber: "Card Number",
      cardExp: "MM/YY",
      cardCvc: "CVC",
      placeOrder: "Confirm Fine Jewelry Order",
      processing: "Verifying secure banking link...",
      orderSuccess: "Order Confirmed Successfully",
      orderNumber: "Order Reference:",
      orderNotice: "You will receive an email confirmation and private courier tracking details. Thank you for choosing ELORA.",
      close: "Close",
    },
    footer: {
      description: "International fine jewelry maison grounded in timeless poise, master European craftsmanship, and understated luxury.",
      atelierNotice: "Barcelona · Paris · Antwerp · Milan",
      linksTitle: "Navigation",
      servicesTitle: "Luxury Services",
      legalTitle: "Ethical Standards",
      newsletterTitle: "The ELORA Private Club",
      newsletterSub: "Receive private invitations to preview new releases and private salon events.",
      newsletterPlaceholder: "Your email address",
      newsletterBtn: "Subscribe",
      rights: "All rights reserved. Registered trademark of fine jewelry.",
      quotes: [
        "Jewelry that tells your story.",
        "Elegance in every detail.",
        "Made to be treasured.",
        "Discover your timeless piece."
      ],
    },
  },
  es: {
    announcement: "Envío gratuito y asegurado a toda Europa · Presentación en estuche de lujo ELORA hecho a mano",
    brandTagline: "Timeless elegance, made to shine",
    nav: {
      collections: "Colecciones",
      bestsellers: "Más Vendidos",
      story: "Nuestra Historia",
      international: "Presencia Internacional",
      contact: "Contacto",
      boutiques: "Salones Privados",
    },
    hero: {
      eyebrow: "Maison de Joyería Fina · Alta Gama",
      title: "Elegancia atemporal, hecha para brillar",
      subtitle: "Creaciones de alta joyería en oro macizo de 18 quilates, diamantes naturales seleccionados y piedras preciosas. Un lujo discreto concebido para ser atesorado por generaciones.",
      discoverBtn: "Descubrir la Colección",
      exploreBtn: "Piezas Más Vendidas",
      quoteBadge: "Jewelry that tells your story",
      scrollHint: "Explorar la maison",
    },
    quote1: {
      main: "Elegancia en cada detalle.",
      sub: "Creadas para ser un tesoro eterno.",
    },
    collections: {
      eyebrow: "Catálogo Exclusivo",
      title: "Las Cuatro Colecciones de ELORA",
      subtitle: "Cada pieza nace del equilibrio meticuloso entre líneas contemporáneas y el saber hacer de la orfebrería europea de alta escuela.",
      all: "Todas las Piezas",
      rings: "Anillos",
      necklaces: "Collares",
      earrings: "Pendientes",
      bracelets: "Pulseras",
      viewPieces: "Ver creaciones",
      itemsCount: "piezas únicas",
    },
    bestsellers: {
      eyebrow: "Piezas Icónicas",
      title: "Los Más Vendidos",
      subtitle: "Las joyas favoritas de nuestras clientas en Barcelona, París, Ginebra y Milán.",
      addToCart: "Añadir a la Cesta",
      quickView: "Vista Rápida",
      viewAllCatalog: "Explorar todo el Catálogo",
      filterAll: "Todos",
      filterRings: "Anillos",
      filterNecklaces: "Collares",
      filterEarrings: "Pendientes",
      filterBracelets: "Pulseras",
    },
    story: {
      eyebrow: "Herencia & Visión",
      title: "Nuestra Historia",
      p1: "ELORA nació con el deseo de ofrecer a la mujer contemporánea una joyería de alta gama auténtica, libre del artificio del lujo convencional. Desde nuestro atelier fundacional, concebimos cada diseño como una oda a la femineidad serena, la armonía y la luz.",
      p2: "Trabajamos estrechamente con maestros talladores de diamantes en Amberes y talleres orfebres históricos en Milán, París y Barcelona. Nuestra actividad combina creatividad propia con colaboraciones internacionales de élite para seleccionar metales nobles certificados y gemas con alma.",
      p3: "Nuestro objetivo es consolidar ELORA como una maison de referencia internacional: un refugio de lujo discreto para mujeres que valoran la excelencia artesanal tanto en su día a día como en ocasiones especiales.",
      quote: "Descubre tu pieza atemporal.",
      pillar1Title: "Oro 18K Responsable",
      pillar1Desc: "Oro amarillo, blanco y rosa de 18 quilates de procedencia ética certificada Fairmined y reciclaje de alta pureza.",
      pillar2Title: "Diamantes Certificados",
      pillar2Desc: "Gemas naturales de pureza excepcional (VVS-VS) seleccionadas con certificado GIA o HRD bajo el Proceso Kimberley.",
      pillar3Title: "Artesanía de Autor",
      pillar3Desc: "Cada engaste, pulido y acabado es realizado a mano por orfebres con décadas de maestría en Europa.",
    },
    international: {
      eyebrow: "Red Europea de Excelencia",
      title: "Presencia Internacional",
      subtitle: "Un puente de artesanía y belleza que une los principales centros de la alta joyería europea.",
      p1: "En ELORA colaboramos con una red selecta de proveedores, gemólogos y talleres especializados en toda Europa. Esta sinergia transfronteriza nos permite unir el mejor conocimiento del diamante, la fundición de metales nobles y el estilo contemporáneo.",
      p2: "Actualmente comercializamos nuestras colecciones a clientes de España, Francia, Italia, Suiza, Bélgica, Alemania y Reino Unido, con planes de expansión estratégica en salones privados internacionales.",
      capitalsTitle: "Ejes Creativos y Colaboradores",
      antwerp: {
        city: "Amberes",
        role: "Talla & Certificación de Diamantes",
        desc: "Selección individualizada de piedras brillantes en colaboración con los maestros talladores más prestigiosos del distrito del diamante.",
      },
      paris: {
        city: "París",
        role: "Inspiración & Alta Joyería",
        desc: "Salón privado para clientas de alta joyería y desarrollo creativo inspirado en la Place Vendôme.",
      },
      milan: {
        city: "Milán",
        role: "Orfebrería & Micro-Engaste",
        desc: "Trabajo fino de oro de 18k y orfebrería de alta precisión en talleres históricos del distrito de la moda milanés.",
      },
      barcelona: {
        city: "Barcelona",
        role: "Estudio Central & Atelier Principal",
        desc: "Sede creativa, diseño exclusivo de colecciones y atención al cliente en el prestigioso Passeig de Gràcia.",
      },
      expansionNotice: "Plan de expansión 2026-2027: Apertura de salones privados en Zúrich, Londres y Mónaco.",
      whiteGloveShipping: "Transporte blindado y asegurado al 100% para cada pedido internacional con mensajería privada.",
    },
    contact: {
      eyebrow: "Atención Personalizada",
      title: "Contacto & Cita Privada",
      subtitle: "Nuestro equipo de conserjería estará encantado de atender tu petición, asesorarte sobre una talla o concertar una cita en nuestro salón.",
      formTitle: "Envíanos un mensaje",
      nameLabel: "Nombre completo",
      namePlaceholder: "Tu identidad",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "nombre@dominio.com",
      phoneLabel: "Teléfono (opcional)",
      phonePlaceholder: "+34 600 000 000",
      typeLabel: "Tipo de consulta",
      typeOptions: {
        bespoke: "Petición de alta joyería a medida (Bespoke)",
        appointment: "Cita privada en el salón (Barcelona / París)",
        order: "Información sobre un pedido o pieza",
        press: "Prensa & Colaboraciones internacionales",
      },
      cityLabel: "Ciudad de residencia",
      messageLabel: "¿Cómo podemos ayudarte?",
      messagePlaceholder: "Cuéntanos tu deseo o la pieza que buscas...",
      sendBtn: "Solicitar Información",
      sending: "Enviando...",
      sentSuccess: "Gracias. Tu consulta ha sido transmitida a nuestra conserjería privada. Te responderemos en menos de 24 horas.",
      directContact: "Conserjería Directa",
      emailDomain: "concierge@elorajewelry.com",
      conciergeHours: "Lunes a Sábado: 10:00 - 19:30 CET",
      salonAddress: "Passeig de Gràcia 78, 08008 Barcelona",
    },
    cart: {
      title: "Tu Cesta de Compra",
      empty: "Tu cesta está vacía",
      emptySub: "Descubre nuestras creaciones de alta joyería y encuentra tu pieza atemporal.",
      startShopping: "Descubrir Colecciones",
      subtotal: "Subtotal",
      shipping: "Envío",
      freeShipping: "Gratuito (Asegurado)",
      giftWrap: "Estuche de regalo de cortesía",
      giftWrapDesc: "Incluye estuche lacado ELORA, cinta de seda y certificado de autenticidad",
      total: "Total (IVA incluido)",
      checkoutBtn: "Tramitar Pedido Seguro",
      insuredNotice: "Todos los pedidos se entregan mediante transporte blindado de alta seguridad.",
      promoPlaceholder: "Código de privilegio (ej. ELORA10)",
      promoApply: "Aplicar",
      promoApplied: "10% de bienvenida aplicado",
    },
    wishlist: {
      title: "Tus Favoritos",
      empty: "No tienes piezas guardadas",
      emptySub: "Haz clic en el corazón de cualquier joya para guardarla en tus favoritos.",
      moveToCart: "Añadir a la Cesta",
    },
    modal: {
      selectMetal: "Metal Noble:",
      selectSize: "Talla:",
      sizeGuide: "Guía de tallas",
      addToCart: "Añadir a la Cesta",
      addedToCart: "¡Añadido a la cesta!",
      inStock: "Disponible para envío inmediato",
      authenticity: "Certificado de autenticidad y pureza incluido",
      craftDetails: "Detalles de la obra:",
      metal: "Metal",
      stones: "Piedras",
      purity: "Pureza",
      certificate: "Certificado",
    },
    checkout: {
      title: "Pedido Seguro",
      step1: "1. Envío",
      step2: "2. Pago",
      step3: "3. Confirmación",
      shippingInfo: "Datos de Entrega Privada",
      fullName: "Nombre y apellidos",
      address: "Dirección de entrega",
      city: "Ciudad",
      postalCode: "Código Postal",
      country: "País",
      paymentMethod: "Método de Pago",
      creditCard: "Tarjeta de Crédito / Débito (Visa, Mastercard, Amex)",
      bankTransfer: "Transferencia Bancaria Segura (Conserjería)",
      conciergePayment: "Pago en Cita Privada en el Salón",
      cardNumber: "Número de tarjeta",
      cardExp: "MM/AA",
      cardCvc: "CVC",
      placeOrder: "Confirmar Pedido de Alta Joyería",
      processing: "Verificando seguridad bancaria...",
      orderSuccess: "Pedido Confirmado con Éxito",
      orderNumber: "Referencia de Pedido:",
      orderNotice: "Recibirás un correo de confirmación y seguimiento con mensajero privado. Gracias por confiar en ELORA.",
      close: "Cerrar",
    },
    footer: {
      description: "Maison de joyería fina internacional fundada sobre los principios de la elegancia atemporal, la artesanía de élite y el lujo discreto.",
      atelierNotice: "Barcelona · París · Amberes · Milán",
      linksTitle: "Navegación",
      servicesTitle: "Servicios de Lujo",
      legalTitle: "Compromiso Ético",
      newsletterTitle: "Club Privado ELORA",
      newsletterSub: "Recibe invitaciones a estrenos de nuevas colecciones y ventas privadas.",
      newsletterPlaceholder: "Tu correo electrónico",
      newsletterBtn: "Suscribirse",
      rights: "Todos los derechos reservados. Marcas registradas de alta joyería.",
      quotes: [
        "Jewelry that tells your story.",
        "Elegance in every detail.",
        "Made to be treasured.",
        "Discover your timeless piece."
      ],
    },
  },
};
