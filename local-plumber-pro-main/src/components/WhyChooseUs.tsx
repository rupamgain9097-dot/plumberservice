import { Zap, User, IndianRupee, ShieldCheck, Heart, CheckCircle2 } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Fast Response",
    description: "Quick service in your local area within 30 minutes",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: User,
    title: "Experienced Plumber",
    description: "Professional & skilled technicians with 10+ years experience",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    description: "No hidden charges, fair rates with upfront quotes",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: ShieldCheck,
    title: "No Advance Payment",
    description: "Pay only after service completion & satisfaction",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Heart,
    title: "Trusted Service",
    description: "Trusted by 500+ local customers with 4.8★ rating",
    color: "from-rose-500 to-pink-500",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-5 py-2 mb-6">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Why Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Why Choose This Plumber?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We're your trusted local plumbing partner, committed to delivering 
              fast, reliable, and professional service every time.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-card rounded-2xl shadow-card border border-border">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl shadow-card border border-border">
                <p className="text-3xl font-bold text-primary">4.8★</p>
                <p className="text-sm text-muted-foreground">Google Rating</p>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl shadow-card border border-border">
                <p className="text-3xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Available</p>
              </div>
            </div>
          </div>

          {/* Right - Reasons Cards */}
          <div className="space-y-4">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="premium-card flex items-start gap-5 bg-card rounded-2xl p-5 shadow-card border border-border group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <reason.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;