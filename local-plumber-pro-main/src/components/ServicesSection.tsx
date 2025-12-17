import { Phone, MessageCircle, Droplets, Bath, PipetteIcon, Database, UtensilsCrossed, Trash2, AlertTriangle, Wrench } from "lucide-react";
import { Button } from "./ui/button";

const services = [
  {
    icon: Droplets,
    name: "Tap & Faucet Repair",
    description: "Leaky taps, faucet installation & repair",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Bath,
    name: "Bathroom & Toilet Plumbing",
    description: "Toilet repair, flush systems, bathroom fittings",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: PipetteIcon,
    name: "Pipe Leakage Repair",
    description: "Leak detection, pipe repair & replacement",
    gradient: "from-red-500/20 to-orange-500/20",
  },
  {
    icon: Database,
    name: "Water Tank & Motor Repair",
    description: "Tank cleaning, motor repair & installation",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    icon: UtensilsCrossed,
    name: "Kitchen Sink Plumbing",
    description: "Sink installation, drain cleaning, faucet repair",
    gradient: "from-amber-500/20 to-yellow-500/20",
  },
  {
    icon: Trash2,
    name: "Drain Cleaning",
    description: "Blocked drains, sewer line cleaning",
    gradient: "from-slate-500/20 to-gray-500/20",
  },
  {
    icon: AlertTriangle,
    name: "Emergency Plumbing",
    description: "24×7 emergency repairs, burst pipes",
    gradient: "from-rose-500/20 to-pink-500/20",
  },
  {
    icon: Wrench,
    name: "General Plumbing",
    description: "All plumbing services, maintenance & repairs",
    gradient: "from-indigo-500/20 to-blue-500/20",
  },
];

const ServicesSection = () => {
  const phoneNumber = "919876543210";

  const handleWhatsApp = (serviceName: string) => {
    const message = encodeURIComponent(
      `Hi, I need plumbing service. Category: ${serviceName}`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleCall = () => {
    window.open(`tel:+${phoneNumber}`, "_self");
  };

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-5 py-2 mb-6">
            <Wrench className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Plumbing Service Categories
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Choose your service and book instantly via call or WhatsApp
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <div
              key={index}
              className="premium-card bg-card rounded-2xl p-6 shadow-card border border-border group"
            >
              {/* Icon with gradient background */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="font-bold text-lg text-foreground mb-2">{service.name}</h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={handleCall}
                >
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
                <Button
                  variant="whatsapp"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleWhatsApp(service.name)}
                >
                  <MessageCircle className="w-4 h-4" />
                  Book
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;