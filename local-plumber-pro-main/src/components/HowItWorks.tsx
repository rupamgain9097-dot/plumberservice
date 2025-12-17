import { ClipboardList, PhoneCall, UserCheck, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Choose Service",
    description: "Select the plumbing service you need from our categories",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: PhoneCall,
    step: "02",
    title: "Call or WhatsApp",
    description: "Book instantly via call or send us a WhatsApp message",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: UserCheck,
    step: "03",
    title: "Fast Service",
    description: "Expert plumber reaches your doorstep quickly",
    color: "from-emerald-500 to-teal-500",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-secondary/50 to-background">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How Booking Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Simple 3-step process to get your plumbing fixed
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((item, index) => (
            <div key={index} className="relative">
              {/* Card */}
              <div className="premium-card bg-card rounded-3xl p-8 shadow-card border border-border text-center h-full">
                {/* Step Number Badge */}
                <div className={`absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r ${item.color} text-white font-bold text-sm shadow-lg`}>
                  Step {item.step}
                </div>
                
                {/* Icon */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} mx-auto mb-6 flex items-center justify-center shadow-premium mt-4`}>
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="font-bold text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>

              {/* Connector Arrow (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-lg">
                    <ArrowRight className="w-4 h-4 text-accent-foreground" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;