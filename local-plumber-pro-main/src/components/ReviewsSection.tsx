import { Star, MapPin, Quote, BadgeCheck } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Excellent service! Plumber arrived within 30 minutes and fixed my bathroom leak quickly. Very professional.",
    date: "2 days ago",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Best plumbing service in the area. Fair pricing and honest work. Highly recommended!",
    date: "1 week ago",
  },
  {
    name: "Amit Patel",
    rating: 5,
    text: "Called for emergency pipe burst at midnight. They came immediately and saved my home from flooding.",
    date: "3 days ago",
  },
  {
    name: "Sunita Devi",
    rating: 5,
    text: "Good work on kitchen sink installation. Clean and professional. Will use again.",
    date: "5 days ago",
  },
  {
    name: "Vikram Singh",
    rating: 5,
    text: "Very trustworthy plumber. No hidden charges, transparent pricing. Fixed my water tank issue perfectly.",
    date: "1 week ago",
  },
  {
    name: "Meena Gupta",
    rating: 5,
    text: "Fast response and quality work. My bathroom faucet was fixed in just 20 minutes!",
    date: "4 days ago",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-5 py-2 mb-6">
            <BadgeCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Verified Reviews</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Local Customers
          </h2>
          <div className="flex items-center justify-center gap-3 text-lg">
            <div className="flex items-center gap-1 bg-accent/10 px-4 py-2 rounded-full">
              <span className="font-bold text-foreground text-xl">4.8</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-star text-star" />
                ))}
              </div>
            </div>
            <span className="text-muted-foreground">on Google</span>
          </div>
        </div>

        {/* Map Card */}
        <div className="bg-card rounded-3xl p-2 mb-10 shadow-card border border-border overflow-hidden">
          <div className="aspect-video md:aspect-[21/9] bg-gradient-to-br from-secondary to-muted rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-50">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-call/10 rounded-full blur-3xl"></div>
            </div>
            <div className="text-center z-10 p-8">
              <div className="w-20 h-20 rounded-2xl bg-primary mx-auto mb-4 flex items-center justify-center shadow-premium">
                <MapPin className="w-10 h-10 text-primary-foreground" />
              </div>
              <p className="text-foreground font-bold text-xl mb-1">Google Maps Location</p>
              <p className="text-muted-foreground">Your City, Local Service Area</p>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="premium-card bg-card rounded-2xl p-6 shadow-card border border-border group"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-foreground">{review.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-star text-star" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;