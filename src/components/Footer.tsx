import { Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[hsl(var(--background-footer))] text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start text-xl font-bold mb-2">
              <span className="uppercase">FLOWAI.10X</span>
            </div>
            <p className="text-muted-foreground text-sm">Automate. Scale. Succeed.</p>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/flowai.10x?igsh=eXducHFmNmFkaXli"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/@flowai.10x"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
        </div>
      </div>
    </footer>
  );
};

export default Footer;
