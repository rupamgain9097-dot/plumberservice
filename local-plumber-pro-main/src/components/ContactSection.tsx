import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { Button } from "./ui/button";

const ContactSection = () => {
  const phoneNumber = "919876543210";
  const email = "contact@plumberservices.com";
  const whatsappMessage = encodeURIComponent("Hi, I need plumbing service.");

  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-section"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Book?
          </h2>
          <p className="text-white/80 text-lg md:text-xl">
            One-Click Booking – Available 24×7
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-14 max-w-xl mx-auto">
          <Button
            variant="cta"
            size="xl"
            className="flex-1 animate-pulse-glow text-lg"
            onClick={() => window.open(`tel:+${phoneNumber}`, "_self")}
          >
            <Phone className="w-6 h-6" />
            Call Now
          </Button>
          <Button
            variant="whatsapp"
            size="xl"
            className="flex-1 text-lg"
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

        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-6 text-center group hover:bg-white/90 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-primary/10 mx-auto mb-4 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <Phone className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
            </div>
            <p className="font-bold text-foreground mb-1">Call Us</p>
            <p className="text-sm text-muted-foreground">+91 98765 43210</p>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center group hover:bg-white/90 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-whatsapp/10 mx-auto mb-4 flex items-center justify-center group-hover:bg-whatsapp group-hover:scale-110 transition-all duration-300">
              <MessageCircle className="w-7 h-7 text-whatsapp group-hover:text-whatsapp-foreground" />
            </div>
            <p className="font-bold text-foreground mb-1">WhatsApp</p>
            <p className="text-sm text-muted-foreground">Chat with us</p>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center group hover:bg-white/90 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-accent/10 mx-auto mb-4 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
              <Mail className="w-7 h-7 text-accent group-hover:text-accent-foreground" />
            </div>
            <p className="font-bold text-foreground mb-1">Email</p>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center group hover:bg-white/90 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-trust/10 mx-auto mb-4 flex items-center justify-center group-hover:bg-trust group-hover:scale-110 transition-all duration-300">
              <Clock className="w-7 h-7 text-trust group-hover:text-trust-foreground" />
            </div>
            <p className="font-bold text-foreground mb-1">Working Hours</p>
            <p className="text-sm text-muted-foreground">24×7 Available</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;