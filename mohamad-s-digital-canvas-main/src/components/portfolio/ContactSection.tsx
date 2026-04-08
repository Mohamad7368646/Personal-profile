import { Mail, Github, Instagram, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Mohamad7368646" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/0_mohamad_kh?igsh=MXQwMTd0aHVzejZ2YQ==" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/message/FVTD4ECR34TGD1" },
];

const ContactSection = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 bg-card/50">
      <div
        ref={ref}
        className={`container mx-auto px-4 text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-gradient">{t("contact.title")}</span>
        </h2>
        <p className="text-muted-foreground mb-10 text-lg">{t("contact.subtitle")}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="gap-2" asChild>
            <a href="mailto:khalefamohamad17@gmail.com">
              <Mail className="h-5 w-5" />
              {t("contact.email")}
            </a>
          </Button>
          <Button size="lg" variant="outline" className="gap-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground" asChild>
            <a href="https://wa.me/message/FVTD4ECR34TGD1" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              {t("contact.whatsapp")}
            </a>
          </Button>
        </div>

        <div className="flex justify-center gap-6">
          {socials.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 rounded-xl border border-border bg-background hover:border-primary/50 hover:scale-110 transition-all duration-500 text-muted-foreground hover:text-primary ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
              aria-label={s.label}
            >
              <s.icon className="h-6 w-6" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
