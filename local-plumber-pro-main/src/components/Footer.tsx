import { Phone, MessageCircle, MapPin, Wrench, Mail, Clock } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  const phoneNumber = "919876543210";
  const whatsappMessage = encodeURIComponent("Hi, I need plumbing service.");

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto py-14 px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Business Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <Wrench className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xl font-bold block">Plumber</span>
                <span className="text-sm text-primary-foreground/60">Services</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-5">
              Your trusted local plumbing partner. Fast, reliable, and professional plumbing services for all your needs.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <MapPin className="w-4 h-4" />
              <span>Service Area: Your City, Local Area</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-5">Our Services</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="hover:text-primary-foreground transition-colors cursor-pointer">• Tap & Faucet Repair</li>
              <li className="hover:text-primary-foreground transition-colors cursor-pointer">• Bathroom & Toilet Plumbing</li>
              <li className="hover:text-primary-foreground transition-colors cursor-pointer">• Pipe Leakage Repair</li>
              <li className="hover:text-primary-foreground transition-colors cursor-pointer">• Water Tank & Motor</li>
              <li className="hover:text-primary-foreground transition-colors cursor-pointer">• Emergency Plumbing (24×7)</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-5">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="w-4 h-4" />
                <span>contact@plumberservices.com</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Clock className="w-4 h-4" />
                <span>24×7 Available</span>
              </li>
            </ul>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Contact</h3>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/40"
                onClick={() => window.open(`tel:+${phoneNumber}`, "_self")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
              <Button
                variant="whatsapp"
                className="w-full justify-start"
                onClick={() =>
                  window.open(
                    `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
                    "_blank"
                  )
                }
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © 2024 Plumber Services. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/40">
              Demo Website - Built for Local Business Owners
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;