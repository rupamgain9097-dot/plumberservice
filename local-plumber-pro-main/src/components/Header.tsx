import { Phone, MessageCircle, Wrench, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

const Header = () => {
  const phoneNumber = "919876543210";
  const whatsappMessage = encodeURIComponent("Hi, I need plumbing service.");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
              <Wrench className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground text-lg tracking-tight">Plumber</span>
              <span className="text-xs text-muted-foreground block -mt-0.5 font-medium">Services</span>
            </div>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="outline"
              size="default"
              className="border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => window.open(`tel:+${phoneNumber}`, "_self")}
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </Button>
            <Button
              variant="whatsapp"
              size="default"
              onClick={() =>
                window.open(
                  `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
                  "_blank"
                )
              }
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Button
              variant="whatsapp"
              size="sm"
              onClick={() =>
                window.open(
                  `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
                  "_blank"
                )
              }
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-primary/20"
              onClick={() => window.open(`tel:+${phoneNumber}`, "_self")}
            >
              <Phone className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;