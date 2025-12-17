import { Phone, MessageCircle, Clock, User, Zap, CreditCard, Star } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-plumber.jpg";

const trustBadges = [
  { icon: Clock, text: "24×7 Service" },
  { icon: User, text: "Experienced Plumber" },
  { icon: Zap, text: "Fast Response" },
  { icon: CreditCard, text: "Pay After Service" },
];

const HeroSection = () => {
  const phoneNumber = "919876543210";
  const whatsappMessage = encodeURIComponent("Hi, I need plumbing service.");

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Professional plumber at work"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-premium px-5 py-2.5 rounded-full mb-8 animate-fade-up border border-white/20">
            <span className="w-2.5 h-2.5 bg-trust rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-white">Available Now • Same Day Service</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-white text-shadow animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Trusted Plumbing
            <br />
            <span className="text-accent">Services</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Fast, Reliable & Affordable – 24×7 Available
            <br className="hidden sm:block" />
            <span className="text-white/70">Trusted by Local Customers</span>
          </p>

          {/* Rating Badge */}
          <div className="flex items-center gap-3 mb-8 animate-fade-up" style={{ animationDelay: '0.25s' }}>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-star text-star" />
              ))}
            </div>
            <span className="text-white font-semibold">4.8</span>
            <span className="text-white/70 text-sm">Rated by 500+ customers</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button
              variant="cta"
              size="xl"
              className="animate-pulse-glow"
              onClick={() => window.open(`tel:+${phoneNumber}`, "_self")}
            >
              <Phone className="w-6 h-6" />
              Call Now
            </Button>
            <Button
              variant="whatsapp"
              size="xl"
              onClick={() =>
                window.open(
                  `https://wa.me/${phoneNumber}?text=${whatsappMessage}`,
                  "_blank"
                )
              }
            >
              <MessageCircle className="w-6 h-6" />
              WhatsApp Booking
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-3 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/10 transition-all duration-300 hover:bg-white/15 hover:border-white/20"
              >
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <badge.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-white">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;