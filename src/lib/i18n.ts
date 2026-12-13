import type { LanguageCode } from "./store/preferences-store";

export interface UITranslations {
  tagline: string;
  search: string;
  searchPlaceholder: string;
  getQuotes: string;
  helpCenter: string;
  tradeInsights: string;
  signIn: string;
  joinFree: string;
  becomeSupplier: string;
  nav: Record<string, string>;
  sections: {
    browseByIndustry: string;
    popularCategories: string;
    viewAllCategories: string;
    curatedSelection: string;
    featuredProducts: string;
    viewAll: string;
    hotRightNow: string;
    trendingProducts: string;
    insightsAndGuides: string;
    latestFromBlog: string;
    allArticles: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    tagline: "Global B2B Marketplace",
    search: "Search",
    searchPlaceholder: "Search products, suppliers, companies...",
    getQuotes: "Get Quotes",
    helpCenter: "Help Center",
    tradeInsights: "Trade Insights",
    signIn: "Sign In",
    joinFree: "Join Free",
    becomeSupplier: "Become a Supplier →",
    nav: {
      Products: "Products",
      Suppliers: "Suppliers",
      Categories: "Categories",
      "RFQ Marketplace": "RFQ Marketplace",
      "Trade Services": "Trade Services",
      "Trade Intelligence": "Trade Intelligence",
      Blog: "Blog",
    },
    sections: {
      browseByIndustry: "Browse by Industry",
      popularCategories: "Popular Categories",
      viewAllCategories: "View All Categories",
      curatedSelection: "Curated Selection",
      featuredProducts: "Featured Products",
      viewAll: "View All",
      hotRightNow: "Hot Right Now",
      trendingProducts: "Trending Products",
      insightsAndGuides: "Insights & Guides",
      latestFromBlog: "Latest from Our Blog",
      allArticles: "All Articles",
    },
  },
  zh: {
    tagline: "全球B2B外贸平台",
    search: "搜索",
    searchPlaceholder: "搜索产品、供应商、企业...",
    getQuotes: "获取报价",
    helpCenter: "帮助中心",
    tradeInsights: "贸易洞察",
    signIn: "登录",
    joinFree: "免费注册",
    becomeSupplier: "成为供应商 →",
    nav: {
      Products: "产品",
      Suppliers: "供应商",
      Categories: "行业分类",
      "RFQ Marketplace": "采购需求",
      "Trade Services": "贸易服务",
      "Trade Intelligence": "贸易情报",
      Blog: "博客",
    },
    sections: {
      browseByIndustry: "按行业浏览",
      popularCategories: "热门类目",
      viewAllCategories: "查看全部类目",
      curatedSelection: "精选推荐",
      featuredProducts: "精选产品",
      viewAll: "查看全部",
      hotRightNow: "当前热销",
      trendingProducts: "热门产品",
      insightsAndGuides: "行业洞察与指南",
      latestFromBlog: "最新贸易资讯",
      allArticles: "全部文章",
    },
  },
  es: {
    tagline: "Mercado B2B Global",
    search: "Buscar",
    searchPlaceholder: "Buscar productos, proveedores, empresas...",
    getQuotes: "Cotizar",
    helpCenter: "Ayuda",
    tradeInsights: "Análisis",
    signIn: "Iniciar sesión",
    joinFree: "Únete gratis",
    becomeSupplier: "Ser Proveedor →",
    nav: {
      Products: "Productos",
      Suppliers: "Proveedores",
      Categories: "Categorías",
      "RFQ Marketplace": "Solicitudes RFQ",
      "Trade Services": "Servicios",
      "Trade Intelligence": "Inteligencia",
      Blog: "Blog",
    },
    sections: {
      browseByIndustry: "Explorar por Industria",
      popularCategories: "Categorías Populares",
      viewAllCategories: "Ver Categorías",
      curatedSelection: "Selección Destacada",
      featuredProducts: "Productos Destacados",
      viewAll: "Ver Todo",
      hotRightNow: "Tendencia Actual",
      trendingProducts: "Productos en Tendencia",
      insightsAndGuides: "Guías y Perspectivas",
      latestFromBlog: "Último de Nuestro Blog",
      allArticles: "Todos los Artículos",
    },
  },
  fr: {
    tagline: "Place de Marché B2B",
    search: "Rechercher",
    searchPlaceholder: "Rechercher produits, fournisseurs, entreprises...",
    getQuotes: "Devis",
    helpCenter: "Centre d'aide",
    tradeInsights: "Analyses",
    signIn: "Connexion",
    joinFree: "Inscription",
    becomeSupplier: "Devenir Fournisseur →",
    nav: {
      Products: "Produits",
      Suppliers: "Fournisseurs",
      Categories: "Catégories",
      "RFQ Marketplace": "Appels d'offres",
      "Trade Services": "Services",
      "Trade Intelligence": "Intelligence",
      Blog: "Blog",
    },
    sections: {
      browseByIndustry: "Parcourir par Secteur",
      popularCategories: "Catégories Populaires",
      viewAllCategories: "Toutes les Catégories",
      curatedSelection: "Sélection Choisie",
      featuredProducts: "Produits Vedettes",
      viewAll: "Tout Voir",
      hotRightNow: "Populaire en ce Moment",
      trendingProducts: "Produits Tendances",
      insightsAndGuides: "Guides & Analyses",
      latestFromBlog: "Derniers Articles",
      allArticles: "Tous les Articles",
    },
  },
  ar: {
    tagline: "سوق التجارة العالمية B2B",
    search: "بحث",
    searchPlaceholder: "ابحث عن المنتجات والموردين والشركات...",
    getQuotes: "طلب عروض",
    helpCenter: "مركز المساعدة",
    tradeInsights: "رؤى التجارة",
    signIn: "تسجيل الدخول",
    joinFree: "انضم مجاناً",
    becomeSupplier: "كن مورداً ←",
    nav: {
      Products: "المنتجات",
      Suppliers: "الموردون",
      Categories: "الفئات",
      "RFQ Marketplace": "طلبات الأسعار",
      "Trade Services": "خدمات التجارة",
      "Trade Intelligence": "ذكاء التجارة",
      Blog: "المدونة",
    },
    sections: {
      browseByIndustry: "تصفح حسب الصناعة",
      popularCategories: "الفئات الشائعة",
      viewAllCategories: "عرض جميع الفئات",
      curatedSelection: "اختيارات مميزة",
      featuredProducts: "منتجات مميزة",
      viewAll: "عرض الكل",
      hotRightNow: "الأكثر رواجاً",
      trendingProducts: "المنتجات الرائجة",
      insightsAndGuides: "رؤى وأدلة",
      latestFromBlog: "أحدث المقالات",
      allArticles: "جميع المقالات",
    },
  },
  hi: {
    tagline: "ग्लोबल B2B मार्केटप्लेस",
    search: "खोजें",
    searchPlaceholder: "उत्पाद, सप्लायर्स, कंपनियाँ खोजें...",
    getQuotes: "कोटेशन लें",
    helpCenter: "सहायता केंद्र",
    tradeInsights: "ट्रेड इनसाइट्स",
    signIn: "साइन इन",
    joinFree: "मुफ़्त जुड़ें",
    becomeSupplier: "सप्लायर बनें →",
    nav: {
      Products: "उत्पाद",
      Suppliers: "सप्लायर्स",
      Categories: "श्रेणियाँ",
      "RFQ Marketplace": "RFQ मार्केटप्लेस",
      "Trade Services": "ट्रेड सेवाएँ",
      "Trade Intelligence": "ट्रेड इंटेलिजेंस",
      Blog: "ब्लॉग",
    },
    sections: {
      browseByIndustry: "उद्योग के अनुसार ब्राउज़ करें",
      popularCategories: "लोकप्रिय श्रेणियाँ",
      viewAllCategories: "सभी श्रेणियाँ देखें",
      curatedSelection: "चयनित उत्पाद",
      featuredProducts: "प्रमुख उत्पाद",
      viewAll: "सभी देखें",
      hotRightNow: "अभी ट्रेंडिंग",
      trendingProducts: "ट्रेंडिंग उत्पाद",
      insightsAndGuides: "जानकारी और गाइड",
      latestFromBlog: "हमारे ब्लॉग से नवीनतम",
      allArticles: "सभी लेख",
    },
  },
};
