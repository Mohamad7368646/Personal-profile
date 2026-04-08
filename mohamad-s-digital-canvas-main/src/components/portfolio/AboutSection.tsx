import { Code2, Palette, Zap, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { t, lang } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const highlights = [
    { icon: Code2, label: lang === "en" ? "Clean Code" : "كود نظيف", desc: lang === "en" ? "Maintainable & scalable" : "قابل للصيانة والتوسع" },
    { icon: Palette, label: lang === "en" ? "UI/UX Design" : "تصميم واجهات", desc: lang === "en" ? "Pixel-perfect interfaces" : "واجهات دقيقة" },
    { icon: Zap, label: lang === "en" ? "Performance" : "أداء عالي", desc: lang === "en" ? "Optimized & fast" : "محسّن وسريع" },
    { icon: Users, label: lang === "en" ? "Collaboration" : "تعاون", desc: lang === "en" ? "Team-oriented workflow" : "عمل جماعي منظم" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div
        ref={ref}
        className={`container mx-auto px-4 transition-all duration-700 relative z-10 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">{t("about.title")}</span>
        </h2>
        <div className="w-16 h-1 bg-primary/50 rounded-full mx-auto mb-12" />
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-muted-foreground leading-relaxed text-lg">{t("about.p1")}</p>
          <p className="text-muted-foreground leading-relaxed text-lg">{t("about.p2")}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 max-w-4xl mx-auto">
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-primary/5 group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <h.icon className="h-6 w-6" />
              </div>
              <span className="font-semibold text-sm">{h.label}</span>
              <span className="text-xs text-muted-foreground text-center">{h.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
