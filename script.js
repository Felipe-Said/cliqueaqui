/* ============================================================
   SAID LAB — JavaScript (v2)
   i18n engine · language detection · theme toggle · navigation
   ============================================================ */

/* ── Translation Data ──────────────────────────────────────────
   Add new languages by copying any block and translating.
   Keys marked with (HTML) may contain HTML tags.
   ──────────────────────────────────────────────────────────── */
const translations = {

  /* ═══════════ ENGLISH ═══════════ */
  en: {
    // Nav
    nav_home: 'Home',
    nav_services: 'Services',
    nav_stores: 'Stores',
    nav_contact: 'Contact',

    // Priority Banner
    priority_badge: 'Core Focus',
    priority_headline: 'Verified Shopify Payments Infrastructure',
    priority_subheadline: 'Reliable, scalable, and globally accessible payment accounts — built for brands that demand the highest level of trust and performance.',
    priority_cta: 'Get Access',

    // Hero
    hero_badge: 'Available Now',
    hero_headline: 'Stores that sell.<br/>Brands that <span class="gradient-text">last.</span>',
    hero_subheadline: 'We craft premium Shopify stores designed for real brands — high-converting, beautifully designed, and built to scale. No drop-shipping templates. Only professional-grade storefronts.',
    hero_cta_primary: 'Start Now',
    hero_cta_secondary: 'View Stores',

    // Services
    services_label: 'What We Offer',
    services_title: 'End-to-end e-commerce<br/>solutions',
    services_subtitle: 'Everything you need to launch and scale a professional online business, from store development to verified payment accounts.',

    service_featured_badge: 'Primary Service',

    service_1_title: 'Premium Shopify Stores',
    service_1_desc: 'Brand-like, high-conversion design built from scratch. No templates, no generic looks — just premium storefronts.',

    service_2_title: 'Verified Shopify Payments (D2 & D3)',
    service_2_desc: 'Fully verified Shopify Payments accounts, set up and ready to process transactions at scale with global reliability.',

    service_3_title: 'Personal & LLC Documents',
    service_3_desc: 'Complete personal and LLC documentation services available worldwide. Fast, reliable, and fully compliant.',

    service_4_title: 'Custom Bank Accounts',
    service_4_desc: 'Tailored bank accounts set up on demand to match your business structure and operational needs.',

    service_5_title: 'PayPal Accounts',
    service_5_desc: 'Ready-to-use PayPal accounts, configured on demand for seamless payment processing across your stores.',

    service_6_title: 'Stripe Accounts',
    service_6_desc: 'Fully functional Stripe accounts created on demand, ready for immediate integration with your storefront.',

    // Stores
    stores_label: 'Our Work',
    stores_title: 'Live store previews',
    stores_subtitle: 'Browse a selection of stores we\'ve built. Each one is designed to convert visitors into loyal customers.',
    store_placeholder: 'Add store URL to preview',

    // Contact
    contact_label: 'Get in Touch',
    contact_title: 'Let\'s build something<br/>great together',
    contact_subtitle: 'Reach out through any of our channels below. We typically respond within a few hours.',

    contact_wa_main_title: 'Compre sua conta | Felipe Said',
    contact_wa_main_desc: 'Reach us directly for inquiries and project discussions.',
    contact_wa_main_btn: 'Message Us',

    contact_wa_sales_title: 'Compre sua conta | Caue Esplugues',
    contact_wa_sales_desc: 'Talk to our sales representative for pricing and availability.',
    contact_wa_sales_btn: 'Message Us',

    contact_group_title: 'Join Our Network',
    contact_group_desc: 'Become part of our community and get exclusive updates.',
    contact_group_btn: 'Join Group',

    // Footer
    footer_desc: 'Premium e-commerce solutions built for brands that want to stand out and sell.',
    footer_language_label: 'Language',
    footer_theme_label: 'Theme',
    footer_rights: 'All rights reserved.',

    // Theme selector options
    theme_auto: 'Auto',
    theme_light: 'Light',
    theme_dark: 'Dark',
  },

  /* ═══════════ PORTUGUESE ═══════════ */
  pt: {
    nav_home: 'Início',
    nav_services: 'Serviços',
    nav_stores: 'Lojas',
    nav_contact: 'Contato',

    priority_badge: 'Foco Principal',
    priority_headline: 'Infraestrutura Verificada de Pagamentos Shopify',
    priority_subheadline: 'Contas de pagamento confiáveis, escaláveis e acessíveis globalmente — construídas para marcas que exigem o mais alto nível de confiança e desempenho.',
    priority_cta: 'Obter Acesso',

    hero_badge: 'Disponível Agora',
    hero_headline: 'Lojas que vendem.<br/>Marcas que <span class="gradient-text">duram.</span>',
    hero_subheadline: 'Criamos lojas Shopify premium projetadas para marcas reais — alta conversão, design sofisticado e prontas para escalar. Sem templates genéricos. Apenas vitrines profissionais.',
    hero_cta_primary: 'Comece Agora',
    hero_cta_secondary: 'Ver Lojas',

    services_label: 'O Que Oferecemos',
    services_title: 'Soluções completas<br/>para e-commerce',
    services_subtitle: 'Tudo o que você precisa para lançar e escalar um negócio online profissional, desde desenvolvimento de lojas até contas de pagamento verificadas.',

    service_featured_badge: 'Serviço Principal',

    service_1_title: 'Lojas Shopify Premium',
    service_1_desc: 'Design profissional de alta conversão, criado do zero. Sem templates, sem aparência genérica — apenas vitrines premium.',

    service_2_title: 'Shopify Payments Verificados (D2 & D3)',
    service_2_desc: 'Contas Shopify Payments totalmente verificadas, configuradas e prontas para processar transações em escala com confiabilidade global.',

    service_3_title: 'Documentos Pessoais & LLC',
    service_3_desc: 'Serviços completos de documentação pessoal e LLC disponíveis mundialmente. Rápidos, confiáveis e totalmente conformes.',

    service_4_title: 'Contas Bancárias Personalizadas',
    service_4_desc: 'Contas bancárias customizadas, configuradas sob demanda para se adequar à estrutura e necessidades do seu negócio.',

    service_5_title: 'Contas PayPal',
    service_5_desc: 'Contas PayPal prontas para uso, configuradas sob demanda para processamento de pagamentos integrado em suas lojas.',

    service_6_title: 'Contas Stripe',
    service_6_desc: 'Contas Stripe totalmente funcionais, criadas sob demanda e prontas para integração imediata com sua loja.',

    stores_label: 'Nosso Trabalho',
    stores_title: 'Pré-visualização de lojas',
    stores_subtitle: 'Navegue por uma seleção de lojas que construímos. Cada uma é projetada para converter visitantes em clientes fiéis.',
    store_placeholder: 'Adicione a URL da loja',

    contact_label: 'Entre em Contato',
    contact_title: 'Vamos construir algo<br/>incrível juntos',
    contact_subtitle: 'Entre em contato por qualquer um dos nossos canais abaixo. Normalmente respondemos em poucas horas.',

    contact_wa_main_title: 'Compre sua conta | Felipe Said',
    contact_wa_main_desc: 'Fale conosco diretamente para consultas e discussões de projetos.',
    contact_wa_main_btn: 'Enviar Mensagem',

    contact_wa_sales_title: 'Compre sua conta | Caue Esplugues',
    contact_wa_sales_desc: 'Fale com nosso representante de vendas para preços e disponibilidade.',
    contact_wa_sales_btn: 'Enviar Mensagem',

    contact_group_title: 'Junte-se à Nossa Rede',
    contact_group_desc: 'Faça parte da nossa comunidade e receba atualizações exclusivas.',
    contact_group_btn: 'Entrar no Grupo',

    footer_desc: 'Soluções premium de e-commerce feitas para marcas que querem se destacar e vender.',
    footer_language_label: 'Idioma',
    footer_theme_label: 'Tema',
    footer_rights: 'Todos os direitos reservados.',

    theme_auto: 'Automático',
    theme_light: 'Claro',
    theme_dark: 'Escuro',
  },

  /* ═══════════ SPANISH ═══════════ */
  es: {
    nav_home: 'Inicio',
    nav_services: 'Servicios',
    nav_stores: 'Tiendas',
    nav_contact: 'Contacto',

    priority_badge: 'Enfoque Principal',
    priority_headline: 'Infraestructura Verificada de Pagos Shopify',
    priority_subheadline: 'Cuentas de pago confiables, escalables y globalmente accesibles — creadas para marcas que exigen el más alto nivel de confianza y rendimiento.',
    priority_cta: 'Obtener Acceso',

    hero_badge: 'Disponible Ahora',
    hero_headline: 'Tiendas que venden.<br/>Marcas que <span class="gradient-text">perduran.</span>',
    hero_subheadline: 'Creamos tiendas Shopify premium diseñadas para marcas reales — alta conversión, diseño sofisticado y listas para escalar. Sin plantillas genéricas. Solo escaparates profesionales.',
    hero_cta_primary: 'Empezar Ahora',
    hero_cta_secondary: 'Ver Tiendas',

    services_label: 'Lo Que Ofrecemos',
    services_title: 'Soluciones integrales<br/>de e-commerce',
    services_subtitle: 'Todo lo que necesitas para lanzar y escalar un negocio online profesional, desde desarrollo de tiendas hasta cuentas de pago verificadas.',

    service_featured_badge: 'Servicio Principal',

    service_1_title: 'Tiendas Shopify Premium',
    service_1_desc: 'Diseño profesional de alta conversión, creado desde cero. Sin plantillas, sin apariencia genérica — solo escaparates premium.',

    service_2_title: 'Shopify Payments Verificados (D2 & D3)',
    service_2_desc: 'Cuentas Shopify Payments totalmente verificadas, configuradas y listas para procesar transacciones a escala con fiabilidad global.',

    service_3_title: 'Documentos Personales & LLC',
    service_3_desc: 'Servicios completos de documentación personal y LLC disponibles a nivel mundial. Rápidos, confiables y totalmente conformes.',

    service_4_title: 'Cuentas Bancarias Personalizadas',
    service_4_desc: 'Cuentas bancarias a medida, configuradas bajo demanda para adaptarse a la estructura y necesidades de tu negocio.',

    service_5_title: 'Cuentas PayPal',
    service_5_desc: 'Cuentas PayPal listas para usar, configuradas bajo demanda para un procesamiento de pagos integrado en tus tiendas.',

    service_6_title: 'Cuentas Stripe',
    service_6_desc: 'Cuentas Stripe completamente funcionales, creadas bajo demanda y listas para integración inmediata con tu tienda.',

    stores_label: 'Nuestro Trabajo',
    stores_title: 'Vista previa de tiendas',
    stores_subtitle: 'Explora una selección de tiendas que hemos construido. Cada una está diseñada para convertir visitantes en clientes leales.',
    store_placeholder: 'Agrega la URL de la tienda',

    contact_label: 'Contáctanos',
    contact_title: 'Construyamos algo<br/>increíble juntos',
    contact_subtitle: 'Comunícate a través de cualquiera de nuestros canales. Normalmente respondemos en pocas horas.',

    contact_wa_main_title: 'Compre sua conta | Felipe Said',
    contact_wa_main_desc: 'Contáctanos directamente para consultas y discusiones de proyectos.',
    contact_wa_main_btn: 'Enviar Mensaje',

    contact_wa_sales_title: 'Compre sua conta | Caue Esplugues',
    contact_wa_sales_desc: 'Habla con nuestro representante de ventas para precios y disponibilidad.',
    contact_wa_sales_btn: 'Enviar Mensaje',

    contact_group_title: 'Únete a Nuestra Red',
    contact_group_desc: 'Sé parte de nuestra comunidad y recibe actualizaciones exclusivas.',
    contact_group_btn: 'Unirse al Grupo',

    footer_desc: 'Soluciones premium de e-commerce para marcas que quieren destacarse y vender.',
    footer_language_label: 'Idioma',
    footer_theme_label: 'Tema',
    footer_rights: 'Todos los derechos reservados.',

    theme_auto: 'Automático',
    theme_light: 'Claro',
    theme_dark: 'Oscuro',
  },
};


/* ============================================================
   i18n ENGINE
   ============================================================ */

/**
 * Detect the best matching language from browser / navigator.
 * Returns 'en', 'pt', or 'es'. Falls back to 'en'.
 */
function detectLanguage() {
  const supported = Object.keys(translations);
  const langs = navigator.languages || [navigator.language || 'en'];
  for (const lang of langs) {
    const code = lang.toLowerCase().split('-')[0];
    if (supported.includes(code)) return code;
  }
  return 'en';
}

/**
 * Apply translations to every element with [data-i18n].
 * If the element has data-i18n-html="true", innerHTML is used.
 */
function applyTranslations(lang) {
  const dict = translations[lang] || translations.en;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (el.getAttribute('data-i18n-html') === 'true') {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  // Translate <option> elements with data-i18n-option
  document.querySelectorAll('[data-i18n-option]').forEach(opt => {
    const key = opt.getAttribute('data-i18n-option');
    if (dict[key]) opt.textContent = dict[key];
  });

  // Update html lang attribute
  document.documentElement.lang = lang;
}

/**
 * Set language: apply translations, update selector, persist.
 */
function setLanguage(lang) {
  applyTranslations(lang);
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = lang;
  localStorage.setItem('saidlab-lang', lang);
}


/* ============================================================
   THEME ENGINE
   ============================================================ */

/**
 * Apply theme: 'auto', 'light', or 'dark'.
 * - 'auto' removes data-theme (CSS @media takes over).
 * - 'light' / 'dark' sets data-theme on <html>.
 */
function setTheme(mode) {
  if (mode === 'auto') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', mode);
  }
  const sel = document.getElementById('themeSelect');
  if (sel) sel.value = mode;
  localStorage.setItem('saidlab-theme', mode);
}


/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Elements ──────────────────────────────────────────── */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const langSelect = document.getElementById('langSelect');
  const themeSelect = document.getElementById('themeSelect');

  /* ── i18n: load language ───────────────────────────────── */
  const savedLang = localStorage.getItem('saidlab-lang');
  const lang = savedLang || detectLanguage();
  setLanguage(lang);

  /* ── Theme: load preference ────────────────────────────── */
  const savedTheme = localStorage.getItem('saidlab-theme') || 'auto';
  setTheme(savedTheme);

  /* ── Language selector ─────────────────────────────────── */
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
  }

  /* ── Theme selector ────────────────────────────────────── */
  if (themeSelect) {
    themeSelect.addEventListener('change', (e) => {
      setTheme(e.target.value);
    });
  }

  /* ── Sticky Header Shadow ──────────────────────────────── */
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile Menu Toggle ────────────────────────────────── */
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    if (mobileMenu.classList.contains('open')) {
      mobileMenu.style.opacity = '0';
      mobileMenu.style.transform = 'translateY(-8px)';
      setTimeout(() => mobileMenu.classList.remove('open'), 300);
    } else {
      mobileMenu.classList.add('open');
      requestAnimationFrame(() => {
        mobileMenu.style.opacity = '1';
        mobileMenu.style.transform = 'translateY(0)';
      });
    }
  });

  /* Close mobile menu on link click */
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.style.opacity = '0';
      mobileMenu.style.transform = 'translateY(-8px)';
      setTimeout(() => mobileMenu.classList.remove('open'), 300);
    });
  });

  /* ── Active Nav Highlight ──────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-links a');

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        desktopLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ── Scroll Reveal ─────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealElements.forEach(el => revealObserver.observe(el));

  /* ── Store Previews (iframes) ──────────────────────────── */
  document.querySelectorAll('.browser-window').forEach(win => {
    const url = win.getAttribute('data-url');
    if (url && url.trim() !== '') {
      const body = win.querySelector('.browser-body');
      const urlText = win.querySelector('.url-text');
      const placeholder = win.querySelector('.store-placeholder');

      try { urlText.textContent = new URL(url).hostname; }
      catch { urlText.textContent = url; }

      if (placeholder) placeholder.remove();
      const iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.title = 'Store Preview';
      iframe.loading = 'lazy';
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
      body.appendChild(iframe);
    }
  });
});
