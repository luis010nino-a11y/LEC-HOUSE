import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    translation: {
      nav_home: "Inicio",
      nav_shop: "Catálogo",
      nav_drop: "NEW DROP",
      nav_archive: "Alternativas",
      nav_alt: "FAMILIA LEC HOUSE",
      nav_about: "Nosotros",
      nav_contact: "Contacto",
      nav_cart: "Carrito",
      about_content: "NUESTRO EMBLEMA ES LLEVAR LA PALABRA DE DIOS A TODAS LAS NACIONES POR MEDIO DE DISEÑOS UNICOS Y EXCLUSIVOS",
      hero_title: "Bienvenidos",
      hero_subtitle: "Esto es para personas que no pertenecen a este mundo",
      btn_shop: "Comprar",
      btn_discover: "Descubrir Marca",
      section_latest: "Último Drop",
      btn_view_all: "Ver Todo",
      footer_desc: "¿Qué mejor que vestir con propósito?",
      footer_shop: "Tienda",
      footer_new: "Nuevas Llegadas",
      footer_best: "Más Vendidos",
      footer_collections: "Colecciones",
      footer_support: "Soporte",
      footer_faq: "Preguntas Frecuentes",
      footer_shipping: "Envíos y Devoluciones",
      footer_contact: "Contáctanos",
      footer_connect: "Conectar",
      footer_rights: "Todos los derechos reservados."
    }
  },
  en: {
    translation: {
      nav_home: "Home",
      nav_shop: "Shop",
      nav_drop: "New Drop",
      nav_archive: "Alternatives",
      nav_alt: "FAMILIA LEC HOUSE",
      nav_about: "About",
      nav_contact: "Contact",
      nav_cart: "Cart",
      about_content: "OUR EMBLEM IS TO BRING THE WORD OF GOD TO ALL NATIONS THROUGH UNIQUE AND EXCLUSIVE DESIGNS",
      hero_title: "Welcome",
      hero_subtitle: "This is for people who do not belong to this world",
      btn_shop: "Shop Now",
      btn_discover: "Discover Brand",
      section_latest: "Latest Drop",
      btn_view_all: "View All",
      footer_desc: "What better way to dress than with purpose?",
      footer_shop: "Shop",
      footer_new: "New Arrivals",
      footer_best: "Best Sellers",
      footer_collections: "Collections",
      footer_support: "Support",
      footer_faq: "FAQ",
      footer_shipping: "Shipping",
      footer_contact: "Contact Us",
      footer_connect: "Connect",
      footer_rights: "All Rights Reserved."
    }
  },
  ja: {
    translation: {
      nav_home: "ホーム",
      nav_shop: "ショップ",
      nav_drop: "新しいドロップ",
      nav_archive: "オルタナティブ",
      nav_alt: "FAMILIA LEC HOUSE",
      nav_about: "私たちについて",
      nav_contact: "連絡先",
      nav_cart: "カート",
      about_content: "私たちのエンブレムは、ユニークで独占的なデザインを通じて、すべての国に神の言葉をもたらすことです",
      hero_title: "ようこそ",
      hero_subtitle: "これはこの世界に属さない人々のためのものです",
      btn_shop: "今すぐ購入",
      btn_discover: "ブランドを発見",
      section_latest: "最新のドロップ",
      btn_view_all: "すべて見る",
      footer_desc: "目的を持って服を着ること以上に素晴らしいことはありません。",
      footer_shop: "ショップ",
      footer_new: "新着",
      footer_best: "ベストセラー",
      footer_collections: "コレクション",
      footer_support: "サポート",
      footer_faq: "よくある質問",
      footer_shipping: "配送",
      footer_contact: "お問い合わせ",
      footer_connect: "接続",
      footer_rights: "全著作権所有。"
    }
  },
  fr: {
    translation: {
      nav_home: "Accueil",
      nav_shop: "Boutique",
      nav_drop: "Nouveau Drop",
      nav_archive: "Alternatives",
      nav_alt: "FAMILIA LEC HOUSE",
      nav_about: "À Propos",
      nav_contact: "Contact",
      nav_cart: "Panier",
      about_content: "NOTRE EMBLÈME EST D'APPORTER LA PAROLE DE DIEU À TOUTES LES NATIONS À TRAVERS DES DESIGNS UNIQUES ET EXCLUSIFS",
      hero_title: "Bienvenue",
      hero_subtitle: "Ceci est pour les gens qui n'appartiennent pas à ce monde",
      btn_shop: "Acheter",
      btn_discover: "Découvrir",
      section_latest: "Dernier Drop",
      btn_view_all: "Voir Tout",
      footer_desc: "Quoi de mieux que de s'habiller avec un but ?",
      footer_shop: "Boutique",
      footer_new: "Nouveautés",
      footer_best: "Meilleures Ventes",
      footer_collections: "Collections",
      footer_support: "Support",
      footer_faq: "FAQ",
      footer_shipping: "Livraison",
      footer_contact: "Nous Contacter",
      footer_connect: "Connecter",
      footer_rights: "Tous droits réservés."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "es",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
