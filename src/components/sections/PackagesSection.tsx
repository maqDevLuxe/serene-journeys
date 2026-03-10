import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { Crown, Star, Diamond } from "lucide-react";

const packages = [
  {
    icon: Star,
    tier: "Premium",
    name: "Umrah Serenity",
    price: "$4,990",
    duration: "10 Days",
    features: [
      "5-Star Hotel (Haram View)",
      "Private Airport Transfer",
      "Guided Ziyarah Tours",
      "Full-Board Dining",
      "Visa Processing",
    ],
  },
  {
    icon: Crown,
    tier: "Royal",
    name: "Hajj Majesty",
    price: "$12,500",
    duration: "21 Days",
    featured: true,
    features: [
      "Royal Suite at Clock Tower",
      "Private Mercedes Fleet",
      "Personal Scholar Guide",
      "VIP Tent at Mina",
      "Concierge Service 24/7",
      "Premium Health Cover",
    ],
  },
  {
    icon: Diamond,
    tier: "Elite",
    name: "Umrah Exclusive",
    price: "$7,990",
    duration: "14 Days",
    features: [
      "Suite with Kaaba View",
      "GMC Luxury Transport",
      "Scholar-Led Sessions",
      "Gourmet Dining Experience",
      "Spa & Wellness Access",
    ],
  },
];

const PackagesSection = () => (
  <SectionWrapper id="packages" className="bg-background">
    <SectionHeading
      subtitle="Exclusive Offerings"
      title="VIP Pilgrimage Packages"
      description="Meticulously curated packages that blend spiritual devotion with the finest luxury, ensuring every moment of your journey is sacred."
    />
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {packages.map((pkg, i) => (
        <motion.div
          key={pkg.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.7 }}
          className={`magnetic-card rounded-sm p-8 flex flex-col gold-border ${
            pkg.featured
              ? "bg-foreground text-cream relative overflow-hidden"
              : "bg-card"
          }`}
        >
          {pkg.featured && (
            <div className="absolute top-0 right-0 gradient-gold text-foreground text-xs font-body font-bold px-4 py-1 tracking-widest uppercase">
              Most Popular
            </div>
          )}
          <pkg.icon size={32} className={pkg.featured ? "text-gold" : "text-gold"} />
          <p className={`font-body text-xs tracking-[0.3em] uppercase mt-4 ${pkg.featured ? "text-gold-light" : "text-gold"}`}>
            {pkg.tier}
          </p>
          <h3 className="font-display text-2xl font-semibold mt-2">{pkg.name}</h3>
          <div className="mt-4 mb-6">
            <span className="font-display text-4xl font-bold">{pkg.price}</span>
            <span className={`font-body text-sm ml-2 ${pkg.featured ? "text-cream/60" : "text-muted-foreground"}`}>
              / {pkg.duration}
            </span>
          </div>
          <div className="gold-divider mb-6 !mx-0 !w-12" />
          <ul className="space-y-3 flex-1">
            {pkg.features.map((feature) => (
              <li key={feature} className={`font-body text-sm flex items-start gap-2 ${pkg.featured ? "text-cream/80" : "text-muted-foreground"}`}>
                <span className="text-gold mt-0.5">✦</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`mt-8 text-center font-body text-sm font-semibold py-3 px-6 rounded-sm tracking-wider uppercase transition-all duration-300 ${
              pkg.featured
                ? "gradient-gold text-foreground hover:shadow-gold"
                : "border border-gold/50 text-gold hover:bg-gold/10"
            }`}
          >
            Reserve Now
          </a>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default PackagesSection;
