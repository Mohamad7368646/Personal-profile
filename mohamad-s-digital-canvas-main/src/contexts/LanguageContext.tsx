import React, { createContext, useContext, useState, useEffect } from "react";

type Lang = "en" | "ar";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<string, Record<Lang, string>> = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.about": { en: "About", ar: "عني" },
  "nav.skills": { en: "Skills", ar: "المهارات" },
  "nav.projects": { en: "Projects", ar: "المشاريع" },
  "nav.contact": { en: "Contact", ar: "تواصل" },
  "hero.greeting": { en: "Hello, I'm", ar: "مرحباً، أنا" },
  "hero.name": { en: "Mohamad Khalefa", ar: "محمد خليفة" },
  "hero.title": { en: "Frontend Developer", ar: "مطور واجهات أمامية" },
  "hero.subtitle": {
    en: "Crafting pixel-perfect, high-performance web experiences with modern technologies and clean architecture.",
    ar: "أبني تجارب ويب دقيقة وعالية الأداء باستخدام أحدث التقنيات وهندسة برمجية نظيفة.",
  },
  "hero.cta": { en: "View My Work", ar: "شاهد أعمالي" },
  "hero.contact": { en: "Get In Touch", ar: "تواصل معي" },
  "about.title": { en: "About Me", ar: "عني" },
  "about.p1": {
    en: "I'm a Frontend Developer specialized in crafting high-performance, scalable web applications with a strong focus on user experience and modern architecture. I work with React, TypeScript, and the latest frontend ecosystem to deliver production-ready solutions that exceed expectations.",
    ar: "أنا مطور واجهات أمامية متخصص في بناء تطبيقات ويب عالية الأداء وقابلة للتوسع مع تركيز قوي على تجربة المستخدم والهندسة الحديثة. أعمل مع React و TypeScript وأحدث تقنيات الواجهات الأمامية لتقديم حلول جاهزة للإنتاج تتجاوز التوقعات.",
  },
  "about.p2": {
    en: "I combine technical expertise with a deep understanding of design principles to build interfaces that are not only visually stunning but also accessible, maintainable, and optimized for performance across all devices.",
    ar: "أجمع بين الخبرة التقنية والفهم العميق لمبادئ التصميم لبناء واجهات ليست مذهلة بصرياً فحسب، بل أيضاً سهلة الوصول وقابلة للصيانة ومحسّنة الأداء على جميع الأجهزة.",
  },
  "experience.title": { en: "Experience", ar: "الخبرات" },
  "nav.experience": { en: "Experience", ar: "الخبرات" },
  "skills.title": { en: "Skills & Technologies", ar: "المهارات والتقنيات" },
  "projects.title": { en: "My Projects", ar: "مشاريعي" },
  "projects.viewLive": { en: "Live Demo", ar: "معاينة" },
  "projects.viewCode": { en: "Source Code", ar: "الكود المصدري" },
  "contact.title": { en: "Get In Touch", ar: "تواصل معي" },
  "contact.subtitle": {
    en: "Have a project in mind? Let's work together!",
    ar: "لديك مشروع في ذهنك؟ لنعمل معاً!",
  },
  "contact.email": { en: "Email Me", ar: "راسلني" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.built": { en: "Built with React & Tailwind CSS", ar: "تم البناء بـ React و Tailwind CSS" },
  "hero.available": { en: "Available for hire", ar: "متاح للعمل" },
  "hero.years": { en: "Years Experience", ar: "سنوات خبرة" },
  "hero.projects": { en: "Projects Done", ar: "مشروع منجز" },
  "hero.satisfaction": { en: "Satisfaction", ar: "رضا العملاء" },
  "testimonials.title": { en: "Client Testimonials", ar: "آراء العملاء" },
  "testimonials.subtitle": {
    en: "What clients say about working with me",
    ar: "ماذا يقول العملاء عن العمل معي",
  },
  "contact.whatsapp": { en: "WhatsApp Me", ar: "تواصل عبر واتساب" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("en");
  const isRTL = lang === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));
  const t = (key: string) => translations[key]?.[lang] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
