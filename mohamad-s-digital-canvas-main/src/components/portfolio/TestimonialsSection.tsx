import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: { en: "Ahmed Hassan", ar: "أحمد حسن" },
    role: { en: "Startup Founder", ar: "مؤسس شركة ناشئة" },
    text: {
      en: "Mohamad delivered an outstanding web application that exceeded our expectations. His attention to detail and clean code architecture made the project a huge success.",
      ar: "قدم محمد تطبيق ويب متميز فاق توقعاتنا. اهتمامه بالتفاصيل وهندسة الكود النظيفة جعلا المشروع نجاحاً كبيراً.",
    },
    rating: 5,
    avatar: "AH",
  },
  {
    name: { en: "Sara Al-Rashid", ar: "سارة الراشد" },
    role: { en: "Product Manager", ar: "مديرة منتجات" },
    text: {
      en: "Working with Mohamad was a great experience. He transformed our design mockups into a pixel-perfect, responsive website with smooth animations and excellent performance.",
      ar: "العمل مع محمد كان تجربة رائعة. حوّل تصاميمنا إلى موقع متجاوب ودقيق مع أنيميشن سلس وأداء ممتاز.",
    },
    rating: 5,
    avatar: "SR",
  },
  {
    name: { en: "Omar Khaled", ar: "عمر خالد" },
    role: { en: "Business Owner", ar: "صاحب عمل" },
    text: {
      en: "Professional, reliable, and highly skilled. Mohamad built our e-commerce platform with modern technologies and delivered on time. Highly recommended!",
      ar: "محترف وموثوق وذو مهارات عالية. بنى محمد منصتنا التجارية بتقنيات حديثة وسلّم في الوقت المحدد. أنصح به بشدة!",
    },
    rating: 5,
    avatar: "OK",
  },
];

const TestimonialsSection = () => {
  const { t, lang } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-24">
      <div
        ref={ref}
        className={`container mx-auto px-4 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">{t("testimonials.title")}</span>
        </h2>
        <p className="text-muted-foreground text-center mb-14 text-lg max-w-2xl mx-auto">
          {t("testimonials.subtitle")}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((item, i) => (
            <div
              key={item.name.en}
              className={`relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-700 group hover:shadow-xl hover:shadow-primary/5 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10 group-hover:text-primary/20 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                "{item.text[lang]}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.name[lang]}</p>
                  <p className="text-xs text-muted-foreground">{item.role[lang]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
