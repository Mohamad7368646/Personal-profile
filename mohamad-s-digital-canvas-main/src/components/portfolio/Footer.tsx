import { Github, Instagram, MessageCircle, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-10 border-t border-border bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-start">
            <a href="#home" className="text-xl font-bold text-gradient">MK</a>
            <p className="text-sm text-muted-foreground mt-1">
              © {new Date().getFullYear()} Mohamad Khalefa. {t("footer.rights")}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/Mohamad7368646" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/0_mohamad_kh?igsh=MXQwMTd0aHVzejZ2YQ==" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://wa.me/message/FVTD4ECR34TGD1" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
