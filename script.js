/**
 * Mohamed Nasr Portfolio Logic
 * Handles translations, animations, and state management.
 */

// --- Translations ---
const translations = {
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'من أنا',
    nav_services: 'الخدمات',
    nav_portfolio: 'الأعمال',
    nav_contact: 'تواصل معي',
    hero_title: 'محمد نصر',
    hero_subtitle: 'مبرمج مواقع محترف أقدّم حلول ويب حديثة وقابلة للتوسع',
    hero_cta: 'ابدأ مشروعك الآن',
    about_title: 'من أنا',
    about_text: 'أنا مبرمج مواقع متخصص في بناء تجارب رقمية استثنائية. أركز على تحويل الأفكار المعقدة إلى واقع ملموس باستخدام أحدث التقنيات العالمية. هدفي هو مساعدة الشركات والأفراد على بناء حضور رقمي قوي وموثوق يتجاوز التوقعات.',
    services_title: 'الخدمات التي أقدمها',
    service_design_title: 'تصميم مواقع احترافية',
    service_design_desc: 'واجهات عصرية وجذابة تركز على تجربة المستخدم وسهولة الاستخدام.',
    service_dev_title: 'تطوير Frontend & Backend',
    service_dev_desc: 'بناء تطبيقات ويب كاملة الأداء باستخدام أقوى أطر العمل البرمجية.',
    service_perf_title: 'تحسين الأداء والسرعة',
    service_perf_desc: 'جعل موقعك يعمل بسرعة البرق لضمان أفضل تجربة لعملائك.',
    service_seo_title: 'تهيئة SEO تقني',
    service_seo_desc: 'تحسين بنية الموقع ليتصدر نتائج محركات البحث بشكل طبيعي وفني.',
    portfolio_title: 'معرض الأعمال',
    portfolio_coming_soon: 'سيتم إضافة الأعمال والمشاريع قريبًا',
    portfolio_desc: 'نحن حالياً بصدد إطلاق مشاريع جديدة ومبتكرة ستظهر هنا قريباً.',
    why_title: 'لماذا تختارني؟',
    why_quality: 'جودة الكود',
    why_quality_desc: 'كود نظيف، منظم، وقابل للصيانة لسنوات قادمة.',
    why_commitment: 'الالتزام بالمواعيد',
    why_commitment_desc: 'أحترم وقتك وألتزم بتسليم المشاريع في مواعيدها المحددة.',
    why_scalability: 'قابلية التطوير',
    why_scalability_desc: 'تصميم أنظمة مرنة يمكنها النمو مع نمو أعمالك.',
    why_support: 'دعم مستمر',
    why_support_desc: 'أنا معك دائماً للمساعدة والتحديث حتى بعد تسليم المشروع.',
    contact_title: 'دعنا نعمل معاً',
    contact_subtitle: 'جاهز لتحويل رؤيتك إلى حقيقة؟ تواصل معي اليوم.',
    contact_facebook: 'تواصل عبر فيسبوك',
    contact_email: 'راسلني عبر البريد الإلكتروني',
    footer_text: 'جميع الحقوق محفوظة © محمد نصر'
  },
  en: {
    nav_home: 'Home',
    nav_about: 'About Me',
    nav_services: 'Services',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Professional Web Developer providing modern, scalable web solutions',
    hero_cta: 'Start Your Project',
    about_title: 'About Me',
    about_text: 'I am a specialized web developer dedicated to building exceptional digital experiences. I focus on turning complex ideas into reality using the latest global technologies. My goal is to help businesses and individuals build a strong, reliable digital presence that exceeds expectations.',
    services_title: 'Services I Offer',
    service_design_title: 'Professional Design',
    service_design_desc: 'Modern, attractive interfaces focusing on user experience and ease of use.',
    service_dev_title: 'Fullstack Development',
    service_dev_desc: 'Building high-performance web applications using robust frameworks.',
    service_perf_title: 'Performance Optimization',
    service_perf_desc: 'Making your site run at lightning speed for the best user experience.',
    service_seo_title: 'Technical SEO',
    service_seo_desc: 'Optimizing site structure to naturally rank higher in search results.',
    portfolio_title: 'Portfolio',
    portfolio_coming_soon: 'Projects will be added soon',
    portfolio_desc: 'We are currently launching new and innovative projects that will appear here shortly.',
    why_title: 'Why Choose Me?',
    why_quality: 'Code Quality',
    why_quality_desc: 'Clean, organized, and maintainable code for years to come.',
    why_commitment: 'Commitment',
    why_commitment_desc: 'I respect your time and strictly adhere to project deadlines.',
    why_scalability: 'Scalability',
    why_scalability_desc: 'Designing flexible systems that grow with your business.',
    why_support: 'Ongoing Support',
    why_support_desc: 'Always here to help and update even after project delivery.',
    contact_title: 'Let\'s Work Together',
    contact_subtitle: 'Ready to turn your vision into reality? Contact me today.',
    contact_facebook: 'Message on Facebook',
    contact_email: 'Send an Email',
    footer_text: 'All Rights Reserved © Mohamed Nasr'
  },
  fr: {
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_services: 'Services',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contact',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Développeur Web Professionnel proposant des solutions modernes et évolutives',
    hero_cta: 'Commencer votre projet',
    about_title: 'À propos de moi',
    about_text: 'Je suis un développeur web spécialisé dans la création d\'expériences numériques exceptionnelles. Mon objectif est d\'aider les entreprises à construire une présence numérique solide.',
    services_title: 'Mes Services',
    service_design_title: 'Design Professionnel',
    service_design_desc: 'Interfaces modernes axées sur l\'expérience utilisateur.',
    service_dev_title: 'Développement Fullstack',
    service_dev_desc: 'Applications web performantes avec les meilleurs frameworks.',
    service_perf_title: 'Optimisation des performances',
    service_perf_desc: 'Vitesse de chargement ultra-rapide.',
    service_seo_title: 'SEO Technique',
    service_seo_desc: 'Optimisation pour les moteurs de recherche.',
    portfolio_title: 'Portfolio',
    portfolio_coming_soon: 'Projets à venir bientôt',
    portfolio_desc: 'De nouveaux projets innovants seront affichés ici prochainement.',
    why_title: 'Pourquoi moi ?',
    why_quality: 'Qualité du code',
    why_quality_desc: 'Code propre et maintenable.',
    why_commitment: 'Engagement',
    why_commitment_desc: 'Respect des délais et transparence.',
    why_scalability: 'Évolutivité',
    why_scalability_desc: 'Systèmes flexibles pour votre croissance.',
    why_support: 'Support continu',
    why_support_desc: 'Accompagnement après livraison.',
    contact_title: 'Travaillons ensemble',
    contact_subtitle: 'Prêt à réaliser votre vision ? Contactez-moi.',
    contact_facebook: 'Facebook',
    contact_email: 'Email',
    footer_text: 'Tous droits réservés © Mohamed Nasr'
  },
  de: {
    nav_home: 'Home',
    nav_about: 'Über mich',
    nav_services: 'Dienstleistungen',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Kontakt',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Professioneller Webentwickler für moderne und skalierbare Lösungen',
    hero_cta: 'Projekt starten',
    about_title: 'Über mich',
    about_text: 'Ich bin ein spezialisierter Webentwickler, der sich auf außergewöhnliche digitale Erlebnisse konzentriert.',
    services_title: 'Dienstleistungen',
    service_design_title: 'Profidesign',
    service_design_desc: 'Moderne Benutzeroberflächen.',
    service_dev_title: 'Fullstack-Entwicklung',
    service_dev_desc: 'Leistungsstarke Web-Apps.',
    service_perf_title: 'Performance',
    service_perf_desc: 'Blitzschnelle Ladezeiten.',
    service_seo_title: 'Technisches SEO',
    service_seo_desc: 'Suchmaschinenoptimierung.',
    portfolio_title: 'Portfolio',
    portfolio_coming_soon: 'Projekte folgen in Kürze',
    portfolio_desc: 'Innovative Projekte werden bald hier veröffentlicht.',
    why_title: 'Warum ich?',
    why_quality: 'Code-Qualität',
    why_quality_desc: 'Sauberer Code.',
    why_commitment: 'Termintreue',
    why_commitment_desc: 'Fristen einhalten.',
    why_scalability: 'Skalierbarkeit',
    why_scalability_desc: 'Flexible Systeme.',
    why_support: 'Support',
    why_support_desc: 'Begleitung nach Release.',
    contact_title: 'Kontaktieren Sie mich',
    contact_subtitle: 'Bereit für Ihr Projekt?',
    contact_facebook: 'Facebook',
    contact_email: 'E-Mail',
    footer_text: 'Alle Rechte vorbehalten © Mohamed Nasr'
  },
  es: {
    nav_home: 'Inicio',
    nav_about: 'Sobre mí',
    nav_services: 'Servicios',
    nav_portfolio: 'Portafolio',
    nav_contact: 'Contacto',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Desarrollador Web Profesional brindando soluciones modernas y escalables',
    hero_cta: 'Comenzar proyecto',
    about_title: 'Sobre mí',
    about_text: 'Desarrollador web especializado en crear experiencias digitales excepcionales.',
    services_title: 'Servicios',
    service_design_title: 'Diseño Profesional',
    service_design_desc: 'Interfaces modernas.',
    service_dev_title: 'Desarrollo Fullstack',
    service_dev_desc: 'Aplicaciones de alto rendimiento.',
    service_perf_title: 'Optimización',
    service_perf_desc: 'Velocidad máxima.',
    service_seo_title: 'SEO Técnico',
    service_seo_desc: 'Optimización para buscadores.',
    portfolio_title: 'Portafolio',
    portfolio_coming_soon: 'Próximamente más proyectos',
    portfolio_desc: 'Estamos preparando proyectos innovadores.',
    why_title: '¿Por qué elegirme?',
    why_quality: 'Calidad de código',
    why_quality_desc: 'Código limpio.',
    why_commitment: 'Compromiso',
    why_commitment_desc: 'Entrega puntual.',
    why_scalability: 'Escalabilidad',
    why_scalability_desc: 'Sistemas flexibles.',
    why_support: 'Soporte continuo',
    why_support_desc: 'Asistencia post-entrega.',
    contact_title: 'Trabajemos juntos',
    contact_subtitle: '¿Listo para tu proyecto?',
    contact_facebook: 'Facebook',
    contact_email: 'Email',
    footer_text: 'Derechos reservados © Mohamed Nasr'
  },
  it: {
    nav_home: 'Home',
    nav_about: 'Chi sono',
    nav_services: 'Servizi',
    nav_portfolio: 'Portfolio',
    nav_contact: 'Contatti',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Sviluppatore Web Professionista per soluzioni moderne e scalabili',
    hero_cta: 'Inizia il tuo progetto',
    about_title: 'Chi sono',
    about_text: 'Sviluppatore web specializzato nella creazione di esperienze digitali eccezionali.',
    services_title: 'Servizi',
    service_design_title: 'Design Professionale',
    service_design_desc: 'Interfacce moderne.',
    service_dev_title: 'Sviluppo Fullstack',
    service_dev_desc: 'App web ad alte prestazioni.',
    service_perf_title: 'Ottimizzazione',
    service_perf_desc: 'Massima velocità.',
    service_seo_title: 'SEO Tecnico',
    service_seo_desc: 'Ottimizzazione motori di ricerca.',
    portfolio_title: 'Portfolio',
    portfolio_coming_soon: 'Progetti in arrivo',
    portfolio_desc: 'Nuovi progetti saranno presto disponibili.',
    why_title: 'Perché scegliere me?',
    why_quality: 'Qualità del codice',
    why_quality_desc: 'Codice pulito.',
    why_commitment: 'Impegno',
    why_commitment_desc: 'Rispetto delle scadenze.',
    why_scalability: 'Scalabilità',
    why_scalability_desc: 'Sistemi flessibili.',
    why_support: 'Supporto continuo',
    why_support_desc: 'Assistenza post-consegna.',
    contact_title: 'Lavoriamo insieme',
    contact_subtitle: 'Pronto per il tuo progetto?',
    contact_facebook: 'Facebook',
    contact_email: 'Email',
    footer_text: 'Tutti i diritti riservati © Mohamed Nasr'
  },
  ru: {
    nav_home: 'Главная',
    nav_about: 'Обо мне',
    nav_services: 'Услуги',
    nav_portfolio: 'Портфолио',
    nav_contact: 'Контакты',
    hero_title: 'Мохамед Наср',
    hero_subtitle: 'Профессиональный веб-разработчик: современные и масштабируемые решения',
    hero_cta: 'Начать проект',
    about_title: 'Обо мне',
    about_text: 'Специализированный веб-разработчик, создающий исключительный цифровой опыт.',
    services_title: 'Услуги',
    service_design_title: 'Профессиональный дизайн',
    service_design_desc: 'Современные интерфейсы.',
    service_dev_title: 'Fullstack разработка',
    service_dev_desc: 'Высокопроизводительные приложения.',
    service_perf_title: 'Оптимизация',
    service_perf_desc: 'Максимальная скорость.',
    service_seo_title: 'Техническое SEO',
    service_seo_desc: 'Поисковая оптимизация.',
    portfolio_title: 'Портфолио',
    portfolio_coming_soon: 'Проекты скоро появятся',
    portfolio_desc: 'Мы готовим инновационные проекты.',
    why_title: 'Почему я?',
    why_quality: 'Качество кода',
    why_quality_desc: 'Чистый код.',
    why_commitment: 'Обязательность',
    why_commitment_desc: 'Соблюдение сроков.',
    why_scalability: 'Масштабируемость',
    why_scalability_desc: 'Гибкие системы.',
    why_support: 'Поддержка',
    why_support_desc: 'Помощь после запуска.',
    contact_title: 'Давайте работать вместе',
    contact_subtitle: 'Готовы к проекту?',
    contact_facebook: 'Facebook',
    contact_email: 'Email',
    footer_text: 'Все права защищены © Мохамед Наср'
  },
  zh: {
    nav_home: '首页',
    nav_about: '关于我',
    nav_services: '服务',
    nav_portfolio: '作品集',
    nav_contact: '联系我',
    hero_title: '穆罕默德·纳赛尔',
    hero_subtitle: '专业网页开发人员，提供现代且可扩展的解决方案',
    hero_cta: '开始你的项目',
    about_title: '关于我',
    about_text: '专注于打造卓越数字体验的网页开发专家。',
    services_title: '服务内容',
    service_design_title: '专业设计',
    service_design_desc: '现代用户界面。',
    service_dev_title: '全栈开发',
    service_dev_desc: '高性能网页应用。',
    service_perf_title: '性能优化',
    service_perf_desc: '极速加载体验。',
    service_seo_title: '技术SEO',
    service_seo_desc: '搜索引擎优化。',
    portfolio_title: '作品集',
    portfolio_coming_soon: '作品即将发布',
    portfolio_desc: '我们正在筹备新的创新项目。',
    why_title: '为什么选择我？',
    why_quality: '代码质量',
    why_quality_desc: '整洁的代码结构。',
    why_commitment: '承诺',
    why_commitment_desc: '严格遵守工期。',
    why_scalability: '可扩展性',
    why_scalability_desc: '灵活的系统架构。',
    why_support: '持续支持',
    why_support_desc: '售后技术维护。',
    contact_title: '让我们开始合作',
    contact_subtitle: '准备好实现你的愿景了吗？',
    contact_facebook: 'Facebook',
    contact_email: '电子邮件',
    footer_text: '版权所有 © 穆罕默德·纳赛尔'
  },
  ja: {
    nav_home: 'ホーム',
    nav_about: '自己紹介',
    nav_services: 'サービス',
    nav_portfolio: '実績',
    nav_contact: 'お問い合わせ',
    hero_title: 'ムハンマド・ナスル',
    hero_subtitle: 'プロフェッショナルWebデベロッパー：モダンで拡張可能なソリューション',
    hero_cta: 'プロジェクトを開始',
    about_title: '自己紹介',
    about_text: '卓越したデジタル体験を構築するWebデベロッパー。',
    services_title: '提供サービス',
    service_design_title: 'プロフェッショナルデザイン',
    service_design_desc: 'モダンなUI設計。',
    service_dev_title: 'フルスタック開発',
    service_dev_desc: '高性能Webアプリ。',
    service_perf_title: 'パフォーマンス最適化',
    service_perf_desc: '高速な読み込み。',
    service_seo_title: 'テクニカルSEO',
    service_seo_desc: '検索エンジン最適化。',
    portfolio_title: '実績',
    portfolio_coming_soon: '近日公開予定',
    portfolio_desc: '現在、新しいプロジェクトを準備中です。',
    why_title: '選ばれる理由',
    why_quality: 'コードの品質',
    why_quality_desc: 'クリーンなコード。',
    why_commitment: '納期遵守',
    why_commitment_desc: '時間を尊重します。',
    why_scalability: '拡張性',
    why_scalability_desc: '柔軟なシステム。',
    why_support: '継続サポート',
    why_support_desc: '納品後のフォロー。',
    contact_title: '一緒に働きましょう',
    contact_subtitle: 'ビジョンを形にしませんか？',
    contact_facebook: 'Facebook',
    contact_email: 'メール',
    footer_text: 'All Rights Reserved © Mohamed Nasr'
  },
  tr: {
    nav_home: 'Ana Sayfa',
    nav_about: 'Hakkımda',
    nav_services: 'Hizmetler',
    nav_portfolio: 'Portföy',
    nav_contact: 'İletişim',
    hero_title: 'Mohamed Nasr',
    hero_subtitle: 'Profesyonel Web Geliştirici: Modern ve ölçeklenebilir çözümler',
    hero_cta: 'Projeye Başla',
    about_title: 'Hakkımda',
    about_text: 'Olağanüstü dijital deneyimler sunan uzman web geliştirici.',
    services_title: 'Hizmetlerim',
    service_design_title: 'Profesyonel Tasarım',
    service_design_desc: 'Modern arayüzler.',
    service_dev_title: 'Fullstack Geliştirme',
    service_dev_desc: 'Yüksek performanslı web uygulamaları.',
    service_perf_title: 'Performans Optimizasyonu',
    service_perf_desc: 'Yıldırım hızında yükleme.',
    service_seo_title: 'Teknik SEO',
    service_seo_desc: 'Arama motoru optimizasyonu.',
    portfolio_title: 'Portföy',
    portfolio_coming_soon: 'Projeler yakında eklenecek',
    portfolio_desc: 'Yeni ve yenilikçi projeler hazırlıyoruz.',
    why_title: 'Neden Ben?',
    why_quality: 'Kod Kalitesi',
    why_quality_desc: 'Temiz ve düzenli kod.',
    why_commitment: 'Bağlılık',
    why_commitment_desc: 'Zamanında teslimat.',
    why_scalability: 'Ölçeklenebilirlik',
    why_scalability_desc: 'Esnek sistemler.',
    why_support: 'Sürekli Destek',
    why_support_desc: 'Teslim sonrası destek.',
    contact_title: 'Birlikte Çalışalım',
    contact_subtitle: 'Vizyonunuzu hayata geçirmeye hazır mısınız?',
    contact_facebook: 'Facebook',
    contact_email: 'E-posta',
    footer_text: 'Tüm Hakları Saklıdır © Mohamed Nasr'
  }
};

let currentLang = 'ar';
let typingInterval = null;

// --- DOM Elements ---
const langSelector = document.getElementById('lang-selector');
const header = document.getElementById('header');
const servicesGrid = document.getElementById('services-grid');
const whyGrid = document.getElementById('why-grid');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Setup Events
    langSelector.addEventListener('change', (e) => setLanguage(e.target.value));
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleReveal);

    // Initial Render
    createAnimatedBackground();
    handleScroll(); // Check scroll pos
    handleReveal(); // Check reveal pos
    setLanguage('ar'); // Default
});

// --- Core Logic ---

function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    const isRtl = lang === 'ar';

    // 1. Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    // 2. Update Text Content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerText = t[key];
        }
    });

    // 3. Dynamic Content Rendering (Services & WhyMe)
    renderServices(t);
    renderWhyMe(t);

    // 4. Typing Effect
    startTypingEffect(t.hero_subtitle);
}

function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('bg-slate-950/80', 'backdrop-blur-lg', 'border-b', 'border-white/10', 'py-3');
        header.classList.remove('bg-transparent', 'py-6');
    } else {
        header.classList.remove('bg-slate-950/80', 'backdrop-blur-lg', 'border-b', 'border-white/10', 'py-3');
        header.classList.add('bg-transparent', 'py-6');
    }
}

function handleReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

function startTypingEffect(text) {
    const element = document.getElementById('hero-typing-text');
    if (typingInterval) clearInterval(typingInterval);
    
    let i = 0;
    element.innerText = '';
    
    typingInterval = setInterval(() => {
        element.innerText = text.slice(0, i);
        i++;
        if (i > text.length) clearInterval(typingInterval);
    }, 40);
}

function createAnimatedBackground() {
    const container = document.getElementById('animated-background');
    const emojis = ['🚀', '💻', '✨', '🔥', '🛠️', '⚡', '🌐', '📱', '💎', '💡'];
    
    // Create Particles
    for (let i = 0; i < 15; i++) {
        const el = document.createElement('div');
        const size = Math.random() * (40 - 20) + 20;
        const duration = Math.random() * (30 - 15) + 15;
        
        el.className = 'drift-particle flex items-center justify-center';
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = `${Math.random() * 100}%`;
        el.style.top = `${Math.random() * 100}%`;
        el.style.fontSize = `${size}px`;
        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `${i * -1}s`;
        
        container.appendChild(el);
    }

    // Create Scan Line
    const scanLine = document.createElement('div');
    scanLine.className = 'scan-line';
    const innerScan = document.createElement('div');
    innerScan.className = 'scan-line-inner';
    scanLine.appendChild(innerScan);
    container.appendChild(scanLine);
}

// --- Dynamic Components Renderers ---

function renderServices(t) {
    const services = [
        {
            title: t.service_design_title,
            desc: t.service_design_desc,
            emoji: '🎨',
            color: 'text-blue-500',
            path: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
        },
        {
            title: t.service_dev_title,
            desc: t.service_dev_desc,
            emoji: '⚙️',
            color: 'text-indigo-500',
            path: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
        },
        {
            title: t.service_perf_title,
            desc: t.service_perf_desc,
            emoji: '🚀',
            color: 'text-cyan-500',
            path: 'M13 10V3L4 14h7v7l9-11h-7z'
        },
        {
            title: t.service_seo_title,
            desc: t.service_seo_desc,
            emoji: '🔍',
            color: 'text-blue-400',
            path: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
        }
    ];

    servicesGrid.innerHTML = services.map(s => `
        <div class="p-8 rounded-3xl glass-effect hover:bg-white/5 transition-all group border border-white/5 hover:border-blue-500/30 relative overflow-hidden">
            <div class="absolute -top-4 -right-4 text-4xl opacity-10 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 rotate-12">
                ${s.emoji}
            </div>
            <div class="mb-6 transform group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 ${s.color}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${s.path}" />
                </svg>
            </div>
            <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
                ${s.title}
            </h3>
            <p class="text-slate-400 leading-relaxed">
                ${s.desc}
            </p>
             <div class="mt-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <div class="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                <div class="w-1 h-1 bg-blue-500 rounded-full animate-pulse" style="animation-delay: 0.1s"></div>
                <div class="w-1 h-1 bg-blue-500 rounded-full animate-pulse" style="animation-delay: 0.2s"></div>
            </div>
        </div>
    `).join('');
}

function renderWhyMe(t) {
    const points = [
        { title: t.why_quality, desc: t.why_quality_desc, emoji: '🛠️' },
        { title: t.why_commitment, desc: t.why_commitment_desc, emoji: '⏰' },
        { title: t.why_scalability, desc: t.why_scalability_desc, emoji: '📈' },
        { title: t.why_support, desc: t.why_support_desc, emoji: '🤝' }
    ];

    whyGrid.innerHTML = points.map((p, idx) => `
        <div class="flex gap-6 p-8 rounded-3xl glass-effect border border-white/5 hover:border-blue-500/20 transition-all group hover:-translate-y-2 duration-300">
            <div class="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/10 text-blue-500 text-2xl font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors animate-float" style="animation-delay: ${idx * 0.5}s">
                ${p.emoji}
            </div>
            <div>
                <h3 class="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">${p.title}</h3>
                <p class="text-slate-400 leading-relaxed">
                    ${p.desc}
                </p>
            </div>
        </div>
    `).join('');
}