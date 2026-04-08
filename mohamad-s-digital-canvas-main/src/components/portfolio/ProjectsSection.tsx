import { ExternalLink, Github } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import projectNourish from "@/assets/project-nourish.png";
import projectLegal from "@/assets/project-legal.png";

const projects = [
  {
    title: { en: "Nourish & Thrives", ar: "Nourish & Thrives" },
    desc: {
      en: "A wellness and nutrition platform focused on healthy living and thriving lifestyles.",
      ar: "منصة صحية وتغذوية تركز على الحياة الصحية وأنماط الحياة المزدهرة.",
    },
    tags: ["React", "TypeScript", "Tailwind"],
    liveUrl: "https://noursh-thrives.com/",
    githubUrl: "https://github.com/Mohamad7368646/nourish-thrive.git",
    image: projectNourish,
  },
  {
    title: { en: "Legal Insights Hub", ar: "Legal Insights Hub" },
    desc: {
      en: "A legal knowledge platform providing insights and resources on various legal topics.",
      ar: "منصة معرفية قانونية تقدم رؤى وموارد حول مواضيع قانونية متنوعة.",
    },
    tags: ["React", "Vite", "Tailwind"],
    liveUrl: "https://legal-insights-hub.com/",
    githubUrl: "https://github.com/Mohamad7368646/legal-insights-hub.git",
    image: projectLegal,
  },
];

const ProjectCard = ({ project, lang, t, index }: { project: (typeof projects)[0]; lang: "en" | "ar"; t: (k: string) => string; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-700 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      <div className="h-48 relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title[lang]}
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{project.title[lang]}</h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.desc[lang]}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="gap-1.5 shadow-md shadow-primary/20" asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3.5 w-3.5" /> {t("projects.viewLive")}
            </a>
          </Button>
          <Button size="sm" variant="outline" className="gap-1.5" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5" /> {t("projects.viewCode")}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">{t("projects.title")}</span>
        </h2>
        <div className="w-16 h-1 bg-primary/50 rounded-full mx-auto mb-14" />
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.title.en} project={project} lang={lang} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
