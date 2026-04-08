import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  { name: "React", color: "61DAFB" },
  { name: "JavaScript", color: "F7DF1E" },
  { name: "TypeScript", color: "3178C6" },
  { name: "Vue.js", color: "4FC08D" },
  { name: "Angular", color: "DD0031" },
  { name: "HTML5", color: "E34F26" },
  { name: "CSS3", color: "1572B6" },
  { name: "Tailwind CSS", color: "06B6D4" },
  { name: "Vite", color: "646CFF" },
  { name: "Next.js", color: "000000" },
  { name: "Git", color: "F05032" },
  { name: "Node.js", color: "339933" },
  { name: "Sass", color: "CC6699" },
  { name: "Figma", color: "F24E1E" },
];

const SkillsSection = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 bg-card/50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.03),transparent_70%)] pointer-events-none" />
      <div
        ref={ref}
        className={`container mx-auto px-4 transition-all duration-700 relative z-10 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">{t("skills.title")}</span>
        </h2>
        <div className="w-16 h-1 bg-primary/50 rounded-full mx-auto mb-14" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5 max-w-5xl mx-auto">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`group flex flex-col items-center gap-3 p-5 rounded-2xl bg-background border border-border hover:border-primary/50 hover:scale-110 hover:-translate-y-1 transition-all duration-500 cursor-default hover:shadow-lg hover:shadow-primary/5 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.name.toLowerCase().replace(/[\s.]/g, "")}/${skill.name.toLowerCase().replace(/[\s.]/g, "")}-original.svg`}
                alt={skill.name}
                className="h-10 w-10 group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
                }}
              />
              <div
                className="hidden h-10 w-10 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: `#${skill.color}20`, color: `#${skill.color}` }}
              >
                {skill.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
