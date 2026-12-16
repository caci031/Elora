import { Language, PageTab } from '../types';

export interface PolicyBlock {
  title: string;
  body: string[];
  bullets?: string[];
  pendingNote?: string;
}

export interface ShippingPolicyLocale {
  eyebrow: string;
  title: string;
  subtitle: string;
  euCard: {
    badge: string;
    title: string;
    timeframeLabel: string;
    timeframeValue: string;
    costLabel: string;
    costValue: string;
    customsLabel: string;
    customsValue: string;
    details: string[];
  };
  nonEuCard: {
    badge: string;
    title: string;
    timeframeLabel: string;
    timeframeValue: string;
    costLabel: string;
    costValue: string;
    customsLabel: string;
    customsValue: string;
    details: string[];
  };
  insuredSection: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: { title: string; desc: string }[];
  };
  customsSection: {
    title: string;
    paragraphs: string[];
    pendingBanner: string;
  };
  pendingTitle: string;
  pendingItems: string[];
}

export interface ReturnsPolicyLocale {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlightBanner: {
    days: string;
    label: string;
    desc: string;
  };
  stepsTitle: string;
  steps: { step: string; title: string; desc: string }[];
  conditionsTitle: string;
  conditions: string[];
  importantNotesTitle: string;
  importantNotes: { label: string; text: string; isPending?: boolean }[];
  pendingTitle: string;
  pendingItems: string[];
  ctaContact: string;
}

export interface LegalPageLocale {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdatedLabel: string;
  sections: PolicyBlock[];
  pendingTitle: string;
  pendingItems: string[];
}

export const policySubNavLabels: Record<
  Language,
  {
    backHome: string;
    backCatalog: string;
    items: { id: Extract<PageTab, 'shipping' | 'returns' | 'terms' | 'privacy'>; label: string }[];
  }
> = {
  ca: {
    backHome: 'Tornar a l’Inici',
    backCatalog: 'Veure Catàleg',
    items: [
      { id: 'shipping', label: 'Enviaments Internacionals' },
      { id: 'returns', label: 'Política de Devolucions' },
      { id: 'terms', label: 'Condicions de Venda Online' },
      { id: 'privacy', label: 'Privacitat & Cookies' },
    ],
  },
  es: {
    backHome: 'Volver al Inicio',
    backCatalog: 'Ver Catálogo',
    items: [
      { id: 'shipping', label: 'Envíos Internacionales' },
      { id: 'returns', label: 'Política de Devoluciones' },
      { id: 'terms', label: 'Condiciones de Venta Online' },
      { id: 'privacy', label: 'Privacidad & Cookies' },
    ],
  },
  en: {
    backHome: 'Back to Home',
    backCatalog: 'Browse Catalog',
    items: [
      { id: 'shipping', label: 'International Shipping' },
      { id: 'returns', label: 'Return Policy' },
      { id: 'terms', label: 'Online Terms of Sale' },
      { id: 'privacy', label: 'Privacy & Cookies' },
    ],
  },
};

export const shippingPolicyContent: Record<Language, ShippingPolicyLocale> = {
  ca: {
    eyebrow: 'Logística Internacional B2C · Transport Blindat',
    title: 'Enviaments Internacionals i Duanes',
    subtitle:
      'ELORA ven directament al consumidor final (B2C) amb enviament blindat i assegurat al 100%, adaptat a les normatives de lliurament dins i fora de la Unió Europea.',
    euCard: {
      badge: 'Zona 01 · Mercat Únic',
      title: 'Enviaments dins la Unió Europea (UE)',
      timeframeLabel: 'Termini de lliurament estimat',
      timeframeValue: '24–48 hores (peces en estoc)',
      costLabel: 'Cost d’enviament assegurat',
      costValue: 'Gratuït dins la Unió Europea',
      customsLabel: 'Duanes i aranzels',
      customsValue: 'Sense duanes ni càrrecs addicionals',
      details: [
        'Cobertura directa als països membres de la Unió Europea (Espanya, França, Itàlia, Bèlgica, Alemanya, Àustria, etc.).',
        'Els preus mostrats al catàleg inclouen l’IVA aplicable segons el que s’indica a la cistella.',
        'Lliurament en mà amb signatura obligatòria del destinatari i seguiment privat.',
      ],
    },
    nonEuCard: {
      badge: 'Zona 02 · Exportació Internacional',
      title: 'Enviaments fora de la Unió Europea',
      timeframeLabel: 'Termini de lliurament estimat',
      timeframeValue: '[Pendent de completar: termini en dies hàbils fora UE]',
      costLabel: 'Cost d’enviament assegurat',
      costValue: '[Pendent de completar: tarifa fixa o mínim gratuït fora UE]',
      customsLabel: 'Duanes, aranzels i impostos locals',
      customsValue: 'Subjecte a normativa del país de destinació',
      details: [
        'Lliurament internacional B2C a països tercers (com Suïssa, Regne Unit i altres destinacions internacionals confirmades).',
        'Cada enviament viatja amb factura comercial d’exportació, declaració de valor i certificats oficials GIA / HRD.',
        'Els terminis poden variar segons els controls duaners locals del país receptor.',
      ],
    },
    insuredSection: {
      eyebrow: 'Seguretat d’Alta Joieria',
      title: 'Enviament Assegurat al 100% fins al Lliurament',
      description:
        'Com ja s’indica a tota la boutique en línia d’ELORA, cada joia s’envia mitjançant transport especialitzat d’alta seguretat amb pòlissa d’assegurança integral fins que la reps personalment.',
      pillars: [
        {
          title: 'Assegurança Integral',
          desc: 'Cobertura del 100% del valor de la peça durant tot el trànsit nacional i internacional.',
        },
        {
          title: 'Embalatge Discret Exterior',
          desc: 'Caixa exterior neutra sense cap referència visible a joieria ni a diamants; a l’interior, estoig lacat ELORA.',
        },
        {
          title: 'Seguiment en Temps Real',
          desc: 'Codi individual (TRK_XXX) per consultar l’estat i la ubicació a la pestanya Seguiment.',
        },
      ],
    },
    customsSection: {
      title: 'Aclariment sobre Duanes, Impostos i Aranzels Internacionals',
      paragraphs: [
        'Per a comandes lliurades dins de la Unió Europea, no existeixen tràmits duaners d’importació ni taxes addicionals en el moment del lliurament.',
        'En canvi, les comandes enviades fora de la Unió Europea (incloent-hi països europeus no comunitaris com Suïssa o el Regne Unit, i resta del món) poden generar despeses de despatx duaner, aranzels d’importació i impostos locals (IVA/VAT/GST del país de destinació) establerts per les autoritats duaneres corresponents.',
      ],
      pendingBanner:
        '[Pendent de confirmar per ELORA: indicar si els enviaments fora de la UE s’efectuen sota modalitat DAP (el client abona els aranzels i impostos locals en rebre la comanda) o DDP (inclosos al preu final).]',
    },
    pendingTitle: 'Dades d’enviaments pendents de confirmar per l’empresa',
    pendingItems: [
      'Termini exacte de lliurament en dies hàbils per a països fora de la Unió Europea.',
      'Tarifa d’enviament per a destinacions extra-UE (o import mínim de comanda per a enviament gratuït internacional).',
      'Modalitat duanera definitiva (DAP —aranzels a càrrec del client— o DDP —inclosos en el pagament) i llista tancada de països admesos fora de la UE.',
      'Termini addicional de fabricació/preparació quan una peça requereixi ajust de talla o no estigui en estoc immediat.',
      'Nom oficial de l’empresa de missatgeria blindada o operador internacional assignat.',
    ],
  },
  es: {
    eyebrow: 'Logística Internacional B2C · Transporte Blindado',
    title: 'Envíos Internacionales y Aduanas',
    subtitle:
      'ELORA vende directamente al consumidor final (B2C) con envío blindado y asegurado al 100%, adaptado a las condiciones de entrega dentro y fuera de la Unión Europea.',
    euCard: {
      badge: 'Zona 01 · Mercado Único',
      title: 'Envíos dentro de la Unión Europea (UE)',
      timeframeLabel: 'Plazo de entrega estimado',
      timeframeValue: '24–48 horas (piezas en stock)',
      costLabel: 'Coste de envío asegurado',
      costValue: 'Gratuito dentro de la Unión Europea',
      customsLabel: 'Aduanas y aranceles',
      customsValue: 'Sin aduanas ni cargos adicionales',
      details: [
        'Cobertura directa en los países miembros de la Unión Europea (España, Francia, Italia, Bélgica, Alemania, Austria, etc.).',
        'Los precios mostrados en el catálogo incluyen el IVA aplicable según se indica en la cesta.',
        'Entrega en mano con firma obligatoria del destinatario y seguimiento privado.',
      ],
    },
    nonEuCard: {
      badge: 'Zona 02 · Exportación Internacional',
      title: 'Envíos fuera de la Unión Europea',
      timeframeLabel: 'Plazo de entrega estimado',
      timeframeValue: '[Pendiente de completar: plazo en días hábiles fuera UE]',
      costLabel: 'Coste de envío asegurado',
      costValue: '[Pendiente de completar: tarifa fija o mínimo gratuito fuera UE]',
      customsLabel: 'Aduanas, aranceles e impuestos locales',
      customsValue: 'Sujeto a normativa del país de destino',
      details: [
        'Entrega internacional B2C a países terceros (como Suiza, Reino Unido y demás destinos internacionales confirmados).',
        'Cada envío incluye factura comercial de exportación, declaración de valor y certificados oficiales GIA / HRD.',
        'Los plazos pueden variar en función de los controles aduaneros locales del país receptor.',
      ],
    },
    insuredSection: {
      eyebrow: 'Seguridad de Alta Joyería',
      title: 'Envío Asegurado al 100% hasta la Entrega',
      description:
        'Tal como ya anuncia la boutique online de ELORA, cada pieza viaja mediante transporte especializado de alta seguridad con póliza de seguro integral hasta que la recibes personalmente.',
      pillars: [
        {
          title: 'Seguro Integral',
          desc: 'Cobertura del 100% del valor de la joya durante todo el tránsito nacional e internacional.',
        },
        {
          title: 'Embalaje Exterior Discreto',
          desc: 'Caja externa neutra sin ninguna mención visible a joyería ni diamantes; en el interior, estuche lacado ELORA.',
        },
        {
          title: 'Seguimiento en Tiempo Real',
          desc: 'Código individual (TRK_XXX) para consultar estado y ubicación en la pestaña Seguimiento.',
        },
      ],
    },
    customsSection: {
      title: 'Aclaración sobre Aduanas, Impuestos y Aranceles Internacionales',
      paragraphs: [
        'Para pedidos entregados dentro de la Unión Europea, no existen trámites aduaneros de importación ni tasas adicionales en el momento de la entrega.',
        'Por el contrario, los pedidos enviados fuera de la Unión Europea (incluidos países europeos extracomunitarios como Suiza o Reino Unido, y resto del mundo) pueden estar sujetos a gastos de despacho aduanero, aranceles de importación e impuestos locales (IVA/VAT/GST del país de destino) fijados por las autoridades del país receptor.',
      ],
      pendingBanner:
        '[Pendiente de confirmar por ELORA: indicar si los envíos fuera de la UE operan bajo modalidad DAP (el cliente abona aranceles e impuestos locales al recibir el pedido) o DDP (incluidos en el precio final).]',
    },
    pendingTitle: 'Datos de envíos pendientes de confirmar por la empresa',
    pendingItems: [
      'Plazo exacto de entrega en días hábiles para países fuera de la Unión Europea.',
      'Tarifa de envío para destinos fuera de la UE (o importe mínimo de pedido para envío gratuito internacional).',
      'Modalidad aduanera definitiva (DAP —aranceles a cargo del comprador— o DDP —incluidos en el pago) y listado cerrado de países atendidos fuera de la UE.',
      'Plazo adicional de fabricación o ajuste cuando una pieza requiera cambio de talla o no esté en stock inmediato.',
      'Nombre oficial del operador de mensajería blindada o transporte asegurado contratado.',
    ],
  },
  en: {
    eyebrow: 'B2C International Logistics · Armored Courier',
    title: 'International Shipping & Customs',
    subtitle:
      'ELORA operates direct-to-consumer (B2C) worldwide with 100% insured high-security shipping, clearly structured for deliveries inside and outside the European Union.',
    euCard: {
      badge: 'Zone 01 · European Single Market',
      title: 'Shipping Within the European Union (EU)',
      timeframeLabel: 'Estimated delivery timeframe',
      timeframeValue: '24–48 hours (in-stock pieces)',
      costLabel: 'Insured shipping fee',
      costValue: 'Complimentary across the EU',
      customsLabel: 'Customs & import duties',
      customsValue: 'No customs clearance or extra tariffs',
      details: [
        'Direct insured delivery across EU member states (Spain, France, Italy, Belgium, Germany, Austria, etc.).',
        'Displayed prices include applicable VAT as shown in your shopping bag and checkout.',
        'Hand delivery requiring recipient signature and private tracking.',
      ],
    },
    nonEuCard: {
      badge: 'Zone 02 · International Export',
      title: 'Shipping Outside the European Union',
      timeframeLabel: 'Estimated delivery timeframe',
      timeframeValue: '[To be completed: business days outside the EU]',
      costLabel: 'Insured shipping fee',
      costValue: '[To be completed: flat rate or free-shipping threshold outside EU]',
      customsLabel: 'Customs, duties & local taxes',
      customsValue: 'Subject to destination country regulations',
      details: [
        'Direct B2C international delivery to non-EU destinations (such as Switzerland, the United Kingdom, and other confirmed countries).',
        'All international parcels include export commercial invoice, insured value declaration, and GIA / HRD certificates.',
        'Final transit time may vary depending on local customs inspection in the destination country.',
      ],
    },
    insuredSection: {
      eyebrow: 'Fine Jewelry Security',
      title: '100% Insured Until Hand Delivery',
      description:
        'As stated across the ELORA online boutique, every creation is dispatched via specialized high-security armored courier with full transit insurance until signed for upon delivery.',
      pillars: [
        {
          title: 'Full-Value Insurance',
          desc: '100% value protection throughout domestic and cross-border transit.',
        },
        {
          title: 'Discreet Outer Packaging',
          desc: 'Unbranded exterior parcel with zero reference to fine jewelry; bespoke ELORA lacquered box inside.',
        },
        {
          title: 'Real-Time Tracking',
          desc: 'Individual tracking reference (TRK_XXX) accessible anytime under the Tracking tab.',
        },
      ],
    },
    customsSection: {
      title: 'Notice on Customs Duties, Import Taxes & Tariffs',
      paragraphs: [
        'Orders delivered within the European Union incur no import customs procedures or additional border fees upon arrival.',
        'Orders shipped outside the European Union (including non-EU European countries such as Switzerland or the UK, and worldwide destinations) may be subject to customs duties, import tariffs, local VAT/GST, and brokerage clearance fees imposed by the destination country.',
      ],
      pendingBanner:
        '[To be completed by ELORA: confirm whether non-EU shipments operate under DAP terms (customs duties and local taxes paid by the customer upon arrival) or DDP terms (included at checkout).]',
    },
    pendingTitle: 'Shipping details to be confirmed by your business',
    pendingItems: [
      'Exact estimated delivery timeframe in business days for non-EU countries.',
      'Non-EU shipping fee or minimum order threshold for complimentary international delivery.',
      'Official customs model (DAP — customer pays import duties/taxes — or DDP — included in final checkout price) and exact list of supported non-EU countries.',
      'Additional lead time for ring resizing or made-to-order pieces not in immediate stock.',
      'Official name of the contracted armored/insured courier partner.',
    ],
  },
};

export const returnsPolicyContent: Record<Language, ReturnsPolicyLocale> = {
  ca: {
    eyebrow: 'Compromís amb la Clienta · B2C',
    title: 'Política de Devolucions i Canvis',
    subtitle:
      'Volem que escullis la teva peça amb total serenitat. Per això ELORA manté una política de devolució de 30 dies amb procediment clar i verificació gemmològica.',
    highlightBanner: {
      days: '30 Dies',
      label: 'Garantia de Devolució & Ajust de Talla Gratuït',
      desc: 'Disposes de 30 dies des de la recepció de la comanda per sol·licitar una devolució o un canvi/ajust de talla, d’acord amb el compromís anunciat a la nostra boutique en línia.',
    },
    stepsTitle: 'Com realitzar una devolució pas a pas',
    steps: [
      {
        step: '01',
        title: 'Sol·licitud a Consergeria',
        desc: 'Escriu a concierge@elorajewelry.com o utilitza el formulari de la pestanya Contacte indicant el codi de comanda/seguiment (TRK_XXX) i la peça que desitges retornar.',
      },
      {
        step: '02',
        title: 'Autorització i Logística',
        desc: 'El nostre equip confirmarà l’admissió i t’enviarà les instruccions de retorn assegurat. [Pendent de completar: confirmar si ELORA gestiona recollida gratuïta per missatger blindat o etiqueta prepagada, i si hi ha cost de transport en retorns des de fora de la UE].',
      },
      {
        step: '03',
        title: 'Preparació Segura del Paquet',
        desc: 'Col·loca la joia dins l’estoig lacat original juntament amb els certificats GIA/HRD, precintes intactes i documentació de compra en un embalatge exterior protector.',
      },
      {
        step: '04',
        title: 'Inspecció i Reemborsament',
        desc: 'Un cop rebuda la peça al nostre atelier i verificat el seu estat original per un gemmòleg, tramitarem el reemborsament pel mateix mètode de pagament. [Pendent de completar: termini exacte d’abonament en dies hàbils].',
      },
    ],
    conditionsTitle: 'Condicions que ha de complir el producte',
    conditions: [
      'La peça no ha d’haver estat utilitzada fora d’una prova breu ni presentar senyals de desgast, cops, ratllades o manipulació per tercers.',
      'Ha de conservar els precintes o etiquetes de seguretat intactes i trobar-se exactament en el seu estat original.',
      'És imprescindible retornar l’estoig artesanal ELORA complet, accessoris inclosos i tots els certificats oficials originals (GIA, HRD i certificat ELORA).',
      '[Pendent de completar: confirmar política d’exclusió per a joies gravades, personalitzades o creacions Bespoke fetes a mida, llevat de defecte de fabricació.]',
    ],
    importantNotesTitle: 'Aspectes addicionals a tenir en compte',
    importantNotes: [
      {
        label: 'Ajust de talla gratuït',
        text: 'Tal com s’anuncia a la web, si només necessites ajustar la talla d’un anell, el servei d’ajust inicial és gratuït dins la UE.',
      },
      {
        label: 'Devolucions internacionals (fora UE)',
        text: '[Pendent de completar: indicar el tractament dels aranzels i impostos d’importació pagats en destinació en cas de devolució des d’un país no comunitari.]',
        isPending: true,
      },
      {
        label: 'Adreça de recepció de devolucions',
        text: '[Pendent de completar: confirmar si totes les devolucions s’envien a Passeig de Gràcia 78, 08008 Barcelona o a un centre logístic específic.]',
        isPending: true,
      },
    ],
    pendingTitle: 'Condicions de devolució pendents de confirmar per l’empresa',
    pendingItems: [
      'Confirmar si els 30 dies són naturals o hàbils des de la data de lliurament.',
      'Confirmar si els costos de devolució (recollida assegurada) són gratuïts a la UE i qui assumeix el transport de retorn fora de la UE.',
      'Termini exacte de reemborsament (p. ex., 5–14 dies hàbils) un cop superada la verificació de qualitat.',
      'Confirmar excepcions per a peces personalitzades/gravades i eventual penalització si falta el certificat GIA/HRD original.',
      'Adreça exacta del centre o atelier receptor de devolucions.',
    ],
    ctaContact: 'Sol·licitar Devolució o Canvi de Talla',
  },
  es: {
    eyebrow: 'Compromiso con el Cliente · B2C',
    title: 'Política de Devoluciones y Cambios',
    subtitle:
      'Queremos que elijas tu joya con absoluta confianza. Por ello ELORA mantiene un plazo de 30 días para devoluciones con un procedimiento claro y verificación gemológica.',
    highlightBanner: {
      days: '30 Días',
      label: 'Garantía de Devolución & Ajuste de Talla Gratuito',
      desc: 'Dispones de 30 días desde la recepción del pedido para solicitar una devolución o un cambio/ajuste de talla, en coherencia con el compromiso anunciado en nuestra boutique online.',
    },
    stepsTitle: 'Cómo realizar una devolución paso a paso',
    steps: [
      {
        step: '01',
        title: 'Solicitud a Conserjería',
        desc: 'Escribe a concierge@elorajewelry.com o utiliza el formulario de la pestaña Contacto indicando tu código de pedido/seguimiento (TRK_XXX) y la pieza que deseas devolver.',
      },
      {
        step: '02',
        title: 'Autorización y Logística',
        desc: 'Nuestro equipo confirmará la solicitud y te facilitará las instrucciones de envío asegurado. [Pendiente de completar: confirmar si ELORA envía mensajería blindada gratuita o etiqueta prepagada, y si existe coste de retorno desde fuera de la UE].',
      },
      {
        step: '03',
        title: 'Preparación Segura del Paquete',
        desc: 'Introduce la joya en su estuche lacado original junto con los certificados GIA/HRD, precintos intactos y documentación de compra en un embalaje exterior protegido.',
      },
      {
        step: '04',
        title: 'Inspección y Reembolso',
        desc: 'Recibida la pieza en nuestro atelier y verificado su estado original por un gemólogo, efectuaremos el reembolso por el mismo método de pago. [Pendiente de completar: plazo exacto de abono en días hábiles].',
      },
    ],
    conditionsTitle: 'Condiciones que debe cumplir el producto',
    conditions: [
      'La pieza no debe haber sido usada ni mostrar señales de desgaste, golpes, arañazos o manipulación por terceros.',
      'Debe conservar sus precintos o etiquetas de seguridad intactos y encontrarse exactamente en su estado original.',
      'Es imprescindible devolver el estuche artesanal ELORA completo, accesorios incluidos y todos los certificados oficiales originales (GIA, HRD y certificado ELORA).',
      '[Pendiente de completar: confirmar exclusión del derecho de devolución para joyas grabadas, personalizadas o encargos Bespoke a medida, salvo defecto de fabricación.]',
    ],
    importantNotesTitle: 'Aspectos adicionales a tener en cuenta',
    importantNotes: [
      {
        label: 'Ajuste de talla gratuito',
        text: 'Tal como anuncia la web, si solo necesitas ajustar la talla de un anillo, el primer ajuste es gratuito dentro de la UE.',
      },
      {
        label: 'Devoluciones internacionales (fuera UE)',
        text: '[Pendiente de completar: aclarar el tratamiento de los aranceles e impuestos de importación abonados en destino en caso de devolución desde fuera de la UE.]',
        isPending: true,
      },
      {
        label: 'Dirección de recepción de devoluciones',
        text: '[Pendiente de completar: confirmar si las devoluciones se envían a Passeig de Gràcia 78, 08008 Barcelona o a otro centro logístico.]',
        isPending: true,
      },
    ],
    pendingTitle: 'Condiciones de devolución pendientes de confirmar por la empresa',
    pendingItems: [
      'Confirmar si los 30 días son naturales o hábiles desde la fecha de entrega.',
      'Confirmar si el coste de envío de devolución (recogida asegurada) es gratuito en la UE y quién asume el retorno desde países fuera de la UE.',
      'Plazo exacto de reembolso (p. ej., 5–14 días hábiles) tras superar el control de calidad.',
      'Confirmar excepciones para piezas personalizadas/grabadas y cargo aplicable si falta el certificado gemológico original.',
      'Dirección exacta del atelier o centro receptor de devoluciones.',
    ],
    ctaContact: 'Solicitar Devolución o Ajuste de Talla',
  },
  en: {
    eyebrow: 'Client Care · B2C Guarantee',
    title: 'Return & Exchange Policy',
    subtitle:
      'We want you to choose your piece with complete peace of mind. ELORA maintains a 30-day return policy backed by a clear procedure and gemological inspection.',
    highlightBanner: {
      days: '30 Days',
      label: 'Return Guarantee & Complimentary Ring Resizing',
      desc: 'You have 30 days from delivery to request a return or size adjustment, matching the commitment featured across our online boutique.',
    },
    stepsTitle: 'How to Request a Return Step by Step',
    steps: [
      {
        step: '01',
        title: 'Contact Concierge',
        desc: 'Email concierge@elorajewelry.com or submit the form under the Contact tab with your order/tracking code (TRK_XXX) and the item you wish to return.',
      },
      {
        step: '02',
        title: 'Return Authorization & Logistics',
        desc: 'Our concierge team will confirm eligibility and provide insured return instructions. [To be completed: confirm whether ELORA arranges complimentary armored pickup or prepaid label, and return shipping responsibility outside the EU].',
      },
      {
        step: '03',
        title: 'Secure Packaging',
        desc: 'Place the piece inside its original lacquered ELORA box alongside GIA/HRD certificates, intact security seals, and purchase documentation within protective outer packaging.',
      },
      {
        step: '04',
        title: 'Inspection & Refund',
        desc: 'Once our atelier gemologist verifies the item’s unworn condition, your refund will be issued to the original payment method. [To be completed: exact refund processing timeframe in business days].',
      },
    ],
    conditionsTitle: 'Product Condition Requirements',
    conditions: [
      'The jewelry must be unworn and free from scratches, impacts, wear, or third-party alteration.',
      'Original security tags/seals must remain intact and unremoved.',
      'All original packaging—including the bespoke ELORA box, accessories, and official GIA/HRD/ELORA certificates—must be returned together.',
      '[To be completed: confirm whether engraved, custom-made, or Bespoke commissions are excluded from returns unless faulty.]',
    ],
    importantNotesTitle: 'Additional Information',
    importantNotes: [
      {
        label: 'Complimentary ring resizing',
        text: 'As stated on the website, an initial ring size adjustment is provided free of charge within the EU.',
      },
      {
        label: 'International non-EU returns',
        text: '[To be completed: clarify refundability or non-refundability of local import duties/taxes paid on non-EU orders.]',
        isPending: true,
      },
      {
        label: 'Return atelier address',
        text: '[To be completed: confirm whether returns are shipped to Passeig de Gràcia 78, 08008 Barcelona or a dedicated logistics hub.]',
        isPending: true,
      },
    ],
    pendingTitle: 'Return policy details to be confirmed by your business',
    pendingItems: [
      'Confirm whether the 30-day window refers to calendar or business days from delivery.',
      'Confirm whether insured return shipping is complimentary within the EU and who bears return costs outside the EU.',
      'Exact refund processing window (e.g., 5–14 business days) following quality inspection.',
      'Confirm exclusions for personalized/engraved items and any replacement fee if original certificates are missing.',
      'Exact physical address for receiving returned parcels.',
    ],
    ctaContact: 'Request a Return or Resizing',
  },
};

export const termsOfSaleContent: Record<Language, LegalPageLocale> = {
  ca: {
    eyebrow: 'Informació Legal & Contractació B2C',
    title: 'Condicions de Venda Online',
    subtitle:
      'Aquestes condicions regulen la compravenda directa al consumidor final (B2C) de peces d’alta joieria a través de la botiga en línia oficial d’ELORA Haute Joaillerie.',
    lastUpdatedLabel: 'Última revisió',
    sections: [
      {
        title: '1. Identificació del Venedor i Model B2C',
        body: [
          'La botiga en línia opera sota la marca comercial ELORA Haute Joaillerie i s’adreça exclusivament a consumidors finals (model B2C) majors de 18 anys amb capacitat legal de contractació.',
          'Adreça de saló mostrada al web: Passeig de Gràcia 78, 08008 Barcelona · Correu electrònic oficial: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[Pendent de completar: Raó social completa, NIF/CIF/VAT intracomunitari, domicili fiscal definitiu i dades d’inscripció al Registre Mercantil.]',
      },
      {
        title: '2. Productes, Autenticitat i Característiques',
        body: [
          'Cada peça s’elabora en or massís de 18 quirats (contrast 750/1000) amb diamants o pedres precioses certificades (GIA / HRD / ELORA) segons s’especifica a la fitxa tècnica de cada joia.',
          'Les fotografies mostrades corresponen al metall i acabat original de cada peça. Les possibles variacions naturals pròpies de les gemmes i del treball artesanal s’indiquen a la descripció.',
        ],
      },
      {
        title: '3. Preus, Impostos i Despeses Duaneres',
        body: [
          'Tots els preus s’expressen en euros (EUR) i inclouen l’IVA aplicable segons el que s’indica a la cistella i al procés de pagament.',
          'En comandes enviades fora de la Unió Europea, poden aplicar-se aranzels, impostos locals d’importació i taxes duaneres regulades pel país receptor, d’acord amb l’apartat d’Enviaments Internacionals.',
        ],
        pendingNote:
          '[Pendent de completar: confirmar si s’accepten altres divises a part d’EUR i el règim duaner definitiu (DAP o DDP) per a vendes fora de la UE.]',
      },
      {
        title: '4. Procés de Compra i Mètodes de Pagament',
        body: [
          'La compra es formalitza afegint les peces a la cistella, completant les dades de lliurament i confirmant el mètode de pagament seleccionat (targeta de crèdit/dèbit, transferència bancària o pagament presencial al saló).',
          'Un cop confirmada la comanda, s’emet una referència única (format TRK_XXX) per al seguiment de l’estat de l’enviament.',
        ],
        pendingNote:
          '[Pendent de completar: indicar la passarel·la oficial de pagament TPV/bancària definitiva i condicions d’acceptació de comandes.]',
      },
      {
        title: '5. Enviaments Assegurats i Lliurament',
        body: [
          'Totes les comandes viatgen amb transport blindat assegurat al 100% i requereixen signatura del destinatari.',
          'Els terminis dins la Unió Europea són de 24–48 hores per a peces en estoc. Els terminis i tarifes fora de la UE estan subjectes a confirmació a l’apartat d’Enviaments Internacionals.',
        ],
      },
      {
        title: '6. Dret de Desistiment i Devolucions (30 dies)',
        body: [
          'El client disposa de 30 dies per sol·licitar la devolució o ajust de talla, sempre que la joia estigui sense usar i s’acompanyi del seu estoig original i certificats gemmològics.',
          'Consulta el procediment complet i les dades pendents de confirmació a l’apartat Política de Devolucions.',
        ],
      },
      {
        title: '7. Garantia Legal i Certificació',
        body: [
          'Les peces compten amb la garantia legal de conformitat aplicable a la venda a consumidors i inclouen certificat d’origen i autenticitat.',
        ],
        pendingNote:
          '[Pendent de completar: concretar la durada de la garantia legal segons jurisdicció del venedor i si ELORA ofereix garantia comercial addicional.]',
      },
      {
        title: '8. Propietat Intel·lectual, Legislació i Avís Acadèmic',
        body: [
          'Els dissenys, textos, marques i imatges d’aquest lloc web pertanyen a ELORA Haute Joaillerie o als seus titulars legítims.',
          'Nota de transparència: com indica l’avís del peu de pàgina, aquesta versió web ha estat publicada actualment amb finalitat educativa i demostrativa sense activitat comercial real.',
        ],
        pendingNote:
          '[Pendent de completar: legislació nacional aplicable, jutjats competents i enllaç a resolució alternativa de litigis en línia quan s’activi l’activitat comercial real.]',
      },
    ],
    pendingTitle: 'Dades legals pendents de completar abans de venda comercial real',
    pendingItems: [
      'Raó social completa, NIF/CIF/VAT i dades del Registre Mercantil.',
      'Domicili social i fiscal complet.',
      'Proveïdor oficial de pagament electrònic (TPV / Stripe / entitat bancària) i divises acceptades.',
      'Jurisdicció, legislació aplicable i condicions exactes de garantia.',
    ],
  },
  es: {
    eyebrow: 'Información Legal & Contratación B2C',
    title: 'Condiciones de Venta Online',
    subtitle:
      'Estas condiciones regulan la compraventa directa al consumidor final (B2C) de piezas de alta joyería a través de la tienda online oficial de ELORA Haute Joaillerie.',
    lastUpdatedLabel: 'Última revisión',
    sections: [
      {
        title: '1. Identificación del Vendedor y Modelo B2C',
        body: [
          'La tienda online opera bajo la marca comercial ELORA Haute Joaillerie y se dirige exclusivamente a consumidores finales (modelo B2C) mayores de 18 años con capacidad legal para contratar.',
          'Dirección de salón mostrada en la web: Passeig de Gràcia 78, 08008 Barcelona · Correo electrónico oficial: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[Pendiente de completar: Razón social completa, NIF/CIF/VAT intracomunitario, domicilio fiscal definitivo y datos de inscripción en el Registro Mercantil.]',
      },
      {
        title: '2. Productos, Autenticidad y Especificaciones',
        body: [
          'Cada pieza se elabora en oro macizo de 18 quilates (contraste 750/1000) con diamantes o piedras preciosas certificadas (GIA / HRD / ELORA) según consta en la ficha técnica de cada joya.',
          'Las fotografías mostradas corresponden al metal y acabado original de cada pieza. Las variaciones naturales propias de las gemas y del trabajo artesanal se detallan en cada ficha.',
        ],
      },
      {
        title: '3. Precios, Impuestos y Gastos Aduaneros',
        body: [
          'Todos los precios se expresan en euros (EUR) e incluyen el IVA aplicable según se muestra en la cesta y en el proceso de pago.',
          'En pedidos enviados fuera de la Unión Europea, pueden aplicarse aranceles, impuestos locales de importación y tasas aduaneras reguladas por el país receptor, conforme al apartado de Envíos Internacionales.',
        ],
        pendingNote:
          '[Pendiente de completar: confirmar si se admiten otras divisas además de EUR y el régimen aduanero definitivo (DAP o DDP) para ventas fuera de la UE.]',
      },
      {
        title: '4. Proceso de Compra y Métodos de Pago',
        body: [
          'La compra se formaliza añadiendo las piezas a la cesta, completando los datos de entrega y confirmando el método de pago elegido (tarjeta de crédito/débito, transferencia bancaria o pago presencial en salón).',
          'Una vez confirmada la compra, se genera una referencia única (formato TRK_XXX) para el seguimiento del envío.',
        ],
        pendingNote:
          '[Pendiente de completar: especificar la pasarela de pago TPV/bancaria definitiva y condiciones de validación de pedidos.]',
      },
      {
        title: '5. Envíos Asegurados y Entrega',
        body: [
          'Todos los pedidos se envían mediante transporte blindado asegurado al 100% y requieren firma del destinatario.',
          'Los plazos dentro de la Unión Europea son de 24–48 horas para piezas en stock. Los plazos y tarifas fuera de la UE quedan pendientes de confirmación en el apartado de Envíos Internacionales.',
        ],
      },
      {
        title: '6. Derecho de Desistimiento y Devoluciones (30 días)',
        body: [
          'El cliente dispone de 30 días para solicitar la devolución o ajuste de talla, siempre que la joya esté sin usar y se acompañe de su estuche original y certificados gemológicos.',
          'Consulta el procedimiento completo y los datos pendientes de confirmación en el apartado Política de Devoluciones.',
        ],
      },
      {
        title: '7. Garantía Legal y Certificación',
        body: [
          'Las piezas cuentan con la garantía legal de conformidad aplicable a la venta B2C e incluyen certificado de origen y autenticidad.',
        ],
        pendingNote:
          '[Pendiente de completar: concretar duración de la garantía legal aplicable y si ELORA ofrece garantía comercial adicional.]',
      },
      {
        title: '8. Propiedad Intelectual, Legislación y Aviso Académico',
        body: [
          'Los diseños, textos, marcas e imágenes de este sitio web pertenecen a ELORA Haute Joaillerie o a sus legítimos titulares.',
          'Nota de transparencia: como indica el aviso del pie de página, esta web ha sido publicada actualmente con finalidad educativa y demostrativa sin actividad comercial real.',
        ],
        pendingNote:
          '[Pendiente de completar: legislación nacional aplicable, juzgados competentes y enlace a resolución de litigios en línea al iniciar actividad comercial real.]',
      },
    ],
    pendingTitle: 'Datos legales pendientes de completar antes de actividad comercial real',
    pendingItems: [
      'Razón social completa, NIF/CIF/VAT y datos del Registro Mercantil.',
      'Domicilio social y fiscal completo.',
      'Proveedor oficial de pago electrónico (TPV / Stripe / banco) y divisas aceptadas.',
      'Jurisdicción, legislación aplicable y condiciones exactas de garantía.',
    ],
  },
  en: {
    eyebrow: 'Legal Information & B2C Terms',
    title: 'Online Terms of Sale',
    subtitle:
      'These terms govern direct-to-consumer (B2C) online sales of fine jewelry creations through the official ELORA Haute Joaillerie boutique.',
    lastUpdatedLabel: 'Last reviewed',
    sections: [
      {
        title: '1. Seller Identification & B2C Scope',
        body: [
          'This online boutique operates under the commercial brand ELORA Haute Joaillerie and is intended exclusively for end consumers (B2C) aged 18 or older with legal capacity to enter into contracts.',
          'Salon address displayed on site: Passeig de Gràcia 78, 08008 Barcelona · Official email: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[To be completed: Full legal entity name, Tax/VAT registration number, official registered office address, and Commercial Registry details.]',
      },
      {
        title: '2. Products, Authenticity & Specifications',
        body: [
          'Each creation is crafted in solid 18-karat gold (750/1000 hallmark) with certified diamonds or gemstones (GIA / HRD / ELORA) as detailed on each product sheet.',
          'Product photographs depict the authentic original metal finish of each piece. Natural variations inherent to gemstones and handcraftsmanship are noted in the specifications.',
        ],
      },
      {
        title: '3. Pricing, Taxes & Customs Duties',
        body: [
          'All prices are listed in euros (EUR) and include applicable VAT as displayed in the bag and checkout flow.',
          'For orders shipped outside the European Union, customs duties, local import taxes, and clearance fees regulated by the destination country may apply, as detailed in our International Shipping page.',
        ],
        pendingNote:
          '[To be completed: confirm supported currencies beyond EUR and final customs terms (DAP or DDP) for non-EU orders.]',
      },
      {
        title: '4. Ordering Flow & Payment Methods',
        body: [
          'Orders are placed by adding pieces to the bag, providing delivery information, and confirming payment (credit/debit card, wire transfer, or private salon payment).',
          'Once confirmed, a unique tracking reference (TRK_XXX) is generated to follow delivery status.',
        ],
        pendingNote:
          '[To be completed: specify live payment gateway provider and order acceptance terms.]',
      },
      {
        title: '5. Insured Shipping & Delivery',
        body: [
          'All shipments travel via 100% insured armored courier and require recipient signature upon delivery.',
          'EU delivery for in-stock items takes 24–48 hours. Non-EU timeframes and fees remain subject to confirmation on the International Shipping page.',
        ],
      },
      {
        title: '6. Right of Withdrawal & Returns (30 Days)',
        body: [
          'Clients may request a return or size adjustment within 30 days, provided the piece is unworn and returned with its original box and gemological certificates.',
          'See full instructions and items pending business confirmation on the Return Policy page.',
        ],
      },
      {
        title: '7. Legal Warranty & Certification',
        body: [
          'All jewelry is covered by the statutory consumer warranty of conformity and accompanied by an official certificate of origin and authenticity.',
        ],
        pendingNote:
          '[To be completed: specify applicable statutory warranty period and any additional commercial warranty offered by ELORA.]',
      },
      {
        title: '8. Intellectual Property, Governing Law & Academic Notice',
        body: [
          'All designs, copy, trademarks, and photography belong to ELORA Haute Joaillerie or their respective rights holders.',
          'Transparency notice: as stated in the footer disclaimer, this web publication is currently an educational demonstration without real commercial transactions.',
        ],
        pendingNote:
          '[To be completed: governing law, competent courts, and consumer dispute resolution notice prior to commercial launch.]',
      },
    ],
    pendingTitle: 'Legal details to be completed prior to live commercial launch',
    pendingItems: [
      'Full registered legal name, VAT/Tax ID, and Commercial Registry entry.',
      'Official registered fiscal address.',
      'Live payment processor details and accepted currencies.',
      'Governing law, competent jurisdiction, and detailed warranty duration.',
    ],
  },
};

export const privacyPolicyContent: Record<Language, LegalPageLocale> = {
  ca: {
    eyebrow: 'Protecció de Dades & Transparència',
    title: 'Privacitat & Política de Cookies',
    subtitle:
      'Informació sobre com tractem les dades personals recollides als formularis d’ELORA Haute Joaillerie i sobre l’ús de cookies i emmagatzematge al navegador.',
    lastUpdatedLabel: 'Última revisió',
    sections: [
      {
        title: '1. Responsable del Tractament',
        body: [
          'Marca: ELORA Haute Joaillerie · Adreça mostrada: Passeig de Gràcia 78, 08008 Barcelona.',
          'Canal de contacte actual: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[Pendent de completar: Raó social completa, NIF/CIF, domicili social del responsable i correu específic de privacitat o DPO si escau.]',
      },
      {
        title: '2. Dades que Recollim i Finalitats',
        body: [
          'Recollim únicament les dades introduïdes voluntàriament als formularis del lloc web:',
        ],
        bullets: [
          'Formulari de Contacte i Cita Privada: nom, correu, telèfon opcional, ciutat, tipus de consulta i missatge per atendre la petició.',
          'Club Privat ELORA (Newsletter): adreça de correu electrònic per enviar novetats i invitacions quan ho sol·licitis.',
          'Comandes i Lliurament: nom, adreça postal, correu i telèfon per gestionar l’enviament assegurat i generar el codi de seguiment.',
        ],
      },
      {
        title: '3. Base Jurídica i Terminis de Conservació',
        body: [
          'El tractament es basa en el consentiment exprés de l’usuari en enviar formularis o subscriure’s, en l’execució de la relació de compravenda B2C i en el compliment d’obligacions legals.',
        ],
        pendingNote:
          '[Pendent de completar: definir els terminis exactes de conservació (en mesos o anys) per a dades de facturació, consultes i subscriptors.]',
      },
      {
        title: '4. Serveis Tècnics i Destinataris',
        body: [
          'Actualment, aquesta aplicació web utilitza serveis externs per gestionar els formularis de contacte/newsletter (Formspree) i el registre de seguiment d’enviaments (SheetDB), a més de la infraestructura d’allotjament web.',
          'No es cedeixen ni es venen dades personals a tercers amb finalitats publicitàries.',
        ],
        pendingNote:
          '[Pendent de completar: llistat complet de proveïdors definitius en producció (allotjament/Netlify, passarel·la de pagament, missatgeria blindada, gestoria) i garanties aplicables si hi ha transferències internacionals fora de l’EEE.]',
      },
      {
        title: '5. Drets de les Persones Interessades (RGPD)',
        body: [
          'Pots exercir en qualsevol moment els drets d’accés, rectificació, supressió, oposició, limitació del tractament i portabilitat enviant una sol·licitud a concierge@elorajewelry.com (o al correu de privacitat definitiu).',
          'També tens dret a presentar una reclamació davant l’autoritat de control de protecció de dades competent (com l’AEPD a Espanya o l’autoritat europea del teu país).',
        ],
      },
      {
        title: '6. Política de Cookies i Emmagatzematge Local',
        body: [
          'Les cookies són petits fitxers que s’emmagatzemen al dispositiu per recordar preferències o mesurar l’ús del lloc web.',
          'En l’estat actual d’aquest projecte, el lloc funciona sense cookies publicitàries ni seguiment màrqueting de tercers; només utilitza recursos tècnics essencials de navegació i càrrega tipogràfica.',
        ],
        bullets: [
          'Cookies/estat tècnic estrictament necessari: gestió d’idioma, cistella de compra i navegació per pestanyes.',
          'Cookies analítiques o publicitàries: no actives per defecte en aquesta versió.',
        ],
        pendingNote:
          '[Pendent de completar: si s’hi afegeixen eines com Google Analytics, Meta Pixel o similars, caldrà actualitzar aquest inventari de cookies i incorporar un bàner de consentiment previ.]',
      },
    ],
    pendingTitle: 'Dades de privacitat pendents de completar per l’empresa',
    pendingItems: [
      'Raó social completa, NIF/CIF i domicili legal del responsable del tractament.',
      'Correu electrònic específic per a drets de privacitat o DPO (si difereix de concierge@elorajewelry.com).',
      'Terminis concrets de conservació de dades per categoria (clients, contactes, newsletter).',
      'Inventari final de proveïdors (allotjament, TPV, missatgeria) i llista definitiva de cookies en producció.',
    ],
  },
  es: {
    eyebrow: 'Protección de Datos & Transparencia',
    title: 'Privacidad & Política de Cookies',
    subtitle:
      'Información sobre cómo tratamos los datos personales recogidos en los formularios de ELORA Haute Joaillerie y sobre el uso de cookies y almacenamiento en el navegador.',
    lastUpdatedLabel: 'Última revisión',
    sections: [
      {
        title: '1. Responsable del Tratamiento',
        body: [
          'Marca: ELORA Haute Joaillerie · Dirección mostrada: Passeig de Gràcia 78, 08008 Barcelona.',
          'Canal de contacto actual: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[Pendiente de completar: Razón social completa, NIF/CIF, domicilio social del responsable y correo específico de privacidad o DPO si aplica.]',
      },
      {
        title: '2. Datos Recopilados y Finalidades',
        body: [
          'Recogemos únicamente los datos facilitados de forma voluntaria en los formularios del sitio web:',
        ],
        bullets: [
          'Formulario de Contacto y Cita Privada: nombre, correo, teléfono opcional, ciudad, tipo de consulta y mensaje para atender tu solicitud.',
          'Club Privado ELORA (Newsletter): correo electrónico para enviarte novedades e invitaciones cuando te suscribas.',
          'Pedidos y Entrega: nombre, dirección postal, correo y teléfono para gestionar el envío asegurado y generar el código de seguimiento.',
        ],
      },
      {
        title: '3. Base Jurídica y Plazos de Conservación',
        body: [
          'El tratamiento se fundamenta en el consentimiento del usuario al enviar formularios o suscribirse, en la ejecución del contrato de compraventa B2C y en el cumplimiento de obligaciones legales.',
        ],
        pendingNote:
          '[Pendiente de completar: concretar los plazos exactos de conservación (en meses o años) para datos de facturación, consultas y suscriptores.]',
      },
      {
        title: '4. Proveedores Técnicos y Destinatarios',
        body: [
          'Actualmente, esta aplicación web utiliza servicios externos para gestionar el envío de formularios (Formspree) y la consulta logística de envíos (SheetDB), además del alojamiento web.',
          'No se ceden ni venden datos personales a terceros con fines publicitarios.',
        ],
        pendingNote:
          '[Pendiente de completar: relación definitiva de proveedores en producción (alojamiento/Netlify, pasarela de pago, mensajería blindada, asesoría fiscal) y garantías aplicables en transferencias internacionales fuera del EEE.]',
      },
      {
        title: '5. Derechos de los Usuarios (RGPD)',
        body: [
          'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a concierge@elorajewelry.com (o al correo de privacidad definitivo).',
          'Asimismo, tienes derecho a presentar una reclamación ante la autoridad de control competente (como la AEPD en España o la autoridad de tu país en la UE).',
        ],
      },
      {
        title: '6. Política de Cookies y Almacenamiento Local',
        body: [
          'Las cookies son pequeños archivos que se guardan en tu dispositivo para recordar preferencias o analizar la navegación.',
          'En el estado actual del proyecto, el sitio funciona sin cookies publicitarias ni de marketing de terceros; únicamente utiliza mecanismos técnicos esenciales de sesión, idioma y cesta.',
        ],
        bullets: [
          'Cookies/estado técnico estrictamente necesario: idioma seleccionado, cesta de compra y navegación entre secciones.',
          'Cookies analíticas o publicitarias: desactivadas / no implementadas en esta versión.',
        ],
        pendingNote:
          '[Pendiente de completar: si se incorporan herramientas como Google Analytics, Meta Pixel o similares, se deberá completar esta tabla de cookies e implementar un banner de consentimiento previo.]',
      },
    ],
    pendingTitle: 'Datos de privacidad pendientes de completar por la empresa',
    pendingItems: [
      'Razón social completa, NIF/CIF y domicilio legal del responsable del tratamiento.',
      'Correo específico para derechos de privacidad o DPO (si difiere de concierge@elorajewelry.com).',
      'Plazos concretos de conservación de datos por tipología (pedidos, consultas, newsletter).',
      'Listado final de encargados de tratamiento (alojamiento, TPV, mensajería) y cookies definitivas en producción.',
    ],
  },
  en: {
    eyebrow: 'Data Protection & Transparency',
    title: 'Privacy & Cookies Policy',
    subtitle:
      'Details on how personal data submitted through ELORA Haute Joaillerie forms is handled, along with clear information on browser cookies and local storage.',
    lastUpdatedLabel: 'Last reviewed',
    sections: [
      {
        title: '1. Data Controller',
        body: [
          'Brand: ELORA Haute Joaillerie · Displayed salon address: Passeig de Gràcia 78, 08008 Barcelona.',
          'Current contact channel: concierge@elorajewelry.com.',
        ],
        pendingNote:
          '[To be completed: Full legal entity name, Tax/VAT ID, registered corporate address, and dedicated privacy/DPO email if applicable.]',
      },
      {
        title: '2. Data Collected & Purposes',
        body: [
          'We collect only the personal details you voluntarily submit across the site’s forms:',
        ],
        bullets: [
          'Contact & Private Appointment Form: full name, email, optional phone, city, inquiry type, and message to respond to your request.',
          'ELORA Private Club (Newsletter): email address to send curated collection previews upon subscription.',
          'Orders & Delivery: full name, shipping address, email, and phone number to arrange insured dispatch and generate a tracking reference.',
        ],
      },
      {
        title: '3. Legal Basis & Retention Periods',
        body: [
          'Processing is grounded in your explicit consent when submitting forms or subscribing, the performance of a B2C purchase agreement, and compliance with statutory obligations.',
        ],
        pendingNote:
          '[To be completed: specify exact data retention durations (months/years) for orders, client inquiries, and newsletter subscribers.]',
      },
      {
        title: '4. Technical Service Providers & Recipients',
        body: [
          'Currently, this web application relies on external technical services to process form submissions (Formspree) and live shipment tracking lookups (SheetDB), alongside web hosting.',
          'Personal data is never sold or shared with third parties for advertising purposes.',
        ],
        pendingNote:
          '[To be completed: final list of production processors (hosting/Netlify, payment gateway, insured courier, accounting) and GDPR safeguards for any transfers outside the EEA.]',
      },
      {
        title: '5. Your Rights (GDPR)',
        body: [
          'You may exercise your rights of access, rectification, erasure, objection, restriction of processing, and data portability at any time by contacting concierge@elorajewelry.com (or the final privacy email).',
          'You also retain the right to lodge a complaint with your local data protection supervisory authority (such as the AEPD in Spain or your national EU authority).',
        ],
      },
      {
        title: '6. Cookies & Local Storage Policy',
        body: [
          'Cookies are small files stored on your device to preserve preferences or measure site usage.',
          'In its current configuration, this website operates without advertising or third-party marketing trackers, using only essential technical state for language selection, shopping bag state, and tab navigation.',
        ],
        bullets: [
          'Strictly necessary technical state: language preference, shopping bag, and active view.',
          'Analytics or marketing cookies: none active in this release.',
        ],
        pendingNote:
          '[To be completed: if tools such as Google Analytics or Meta Pixel are added in production, update the cookie inventory here and display a prior-consent cookie banner.]',
      },
    ],
    pendingTitle: 'Privacy details to be completed by your business',
    pendingItems: [
      'Full legal entity name, Tax/VAT ID, and registered corporate address.',
      'Dedicated privacy/DPO email address (if different from concierge@elorajewelry.com).',
      'Exact data retention timelines by category (orders, inquiries, newsletter).',
      'Final inventory of production service providers and any active analytics/marketing cookies.',
    ],
  },
};
