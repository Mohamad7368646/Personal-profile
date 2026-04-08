import { ArrowDown, Download, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[120px]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center lg:text-start">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {t("hero.available")}
          </div>
          <p className="text-primary font-medium mb-2 text-lg">{t("hero.greeting")}</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            <span className="text-gradient">{t("hero.name")}</span>
          </h1>
          <div className="inline-block">
            <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground animate-typing">
              {t("hero.title")}
            </h2>
          </div>
          <p className="mt-6 text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed text-lg">
            {t("hero.subtitle")}
          </p>
          <div className="flex gap-4 mt-8 justify-center lg:justify-start flex-wrap">
            <Button size="lg" className="gap-2 shadow-lg shadow-primary/25" asChild>
              <a href="#projects">{t("hero.cta")}</a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="#contact">{t("hero.contact")}</a>
            </Button>
            <Button size="lg" variant="ghost" className="gap-2" asChild>
              <a href="https://wa.me/message/FVTD4ECR34TGD1" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 justify-center lg:justify-start">
            <div className="text-center">
              <p className="text-2xl font-bold text-gradient">2+</p>
              <p className="text-xs text-muted-foreground">{t("hero.years")}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gradient">10+</p>
              <p className="text-xs text-muted-foreground">{t("hero.projects")}</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gradient">100%</p>
              <p className="text-xs text-muted-foreground">{t("hero.satisfaction")}</p>
            </div>
          </div>
        </div>

        {/* Profile image */}
        <div className="flex-shrink-0 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl scale-110" />
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-primary/30 bg-card flex items-center justify-center animate-float overflow-hidden shadow-2xl shadow-primary/10">
            <img src={profileImg} alt="Mohamad Khalefa" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
};

export default HeroSection;
