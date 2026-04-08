import { Briefcase, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const experiences = [
  {
    title: { en: "Frontend Developer", ar: "مطور واجهات أمامية" },
    company: { en: "Freelancer", ar: "عمل حر" },
    period: { en: "2023 - Present", ar: "2023 - الحاضر" },
    desc: {
      en: "Building modern, responsive web applications for clients using React, TypeScript, and Tailwind CSS. Delivering high-quality, performant solutions with clean architecture.",
      ar: "بناء تطبيقات ويب حديثة ومتجاوبة للعملاء باستخدام React و TypeScript و Tailwind CSS. تقديم حلول عالية الجودة والأداء بهندسة نظيفة.",
    },
    highlights: {
      en: ["React & TypeScript", "Responsive Design", "Performance Optimization"],
      ar: ["React و TypeScript", "تصميم متجاوب", "تحسين الأداء"],
    },
  },
  {
    title: { en: "Web Developer", ar: "مطور ويب" },
    company: { en: "Self-Learning & Projects", ar: "تعلم ذاتي ومشاريع" },
    period: { en: "2022 - 2023", ar: "2022 - 2023" },
    desc: {
      en: "Developed multiple web projects while mastering frontend technologies. Focused on learning modern frameworks and best practices in web development.",
      ar: "تطوير مشاريع ويب متعددة مع إتقان تقنيات الواجهات الأمامية. التركيز على تعلم الأطر الحديثة وأفضل الممارسات في تطوير الويب.",
    },
    highlights: {
      en: ["JavaScript & HTML/CSS", "Vue.js & Angular", "Git & Version Control"],
      ar: ["JavaScript و HTML/CSS", "Vue.js و Angular", "Git والتحكم بالإصدارات"],
    },
  },
];

const ExperienceSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="experience" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">{t("experience.title")}</span>
        </h2>
        <div className="w-16 h-1 bg-primary/50 rounded-full mx-auto mb-16" />

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({
  exp,
  index,
  lang,
}: {
  exp: (typeof experiences)[0];
  index: number;
  lang: "en" | "ar";
}) => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-start mb-12 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      {/* Dot */}
      <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 mt-6 z-10 shadow-lg shadow-primary/30" />

      {/* Card */}
      <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"}`}>
        <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group hover:shadow-xl hover:shadow-primary/5">
          <div className="flex items-center gap-2 text-primary mb-1">
            <Briefcase className="h-4 w-4" />
            <span className="text-sm font-semibold">{exp.company[lang]}</span>
          </div>
          <h3 className="text-lg font-bold mb-1">{exp.title[lang]}</h3>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <Calendar className="h-3 w-3" />
            <span>{exp.period[lang]}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.desc[lang]}</p>
          <div className="flex flex-wrap gap-2">
            {exp.highlights[lang].map((h) => (
              <span key={h} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
