import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import luxurySuite from "@/assets/luxury-suite.jpg";
import { Bed, Eye, Utensils, Sparkles } from "lucide-react";

const features = [
  { icon: Eye, label: "Haram View Suites", desc: "Wake up to the breathtaking sight of the Holy Mosque" },
  { icon: Bed, label: "King-Size Comfort", desc: "Plush bedding with premium Egyptian cotton linens" },
  { icon: Utensils, label: "Fine Dining", desc: "World-class cuisine from renowned international chefs" },
  { icon: Sparkles, label: "Spa & Wellness", desc: "Rejuvenate body and soul after your spiritual journey" },
];

const AccommodationsSection = () => (
  <SectionWrapper id="accommodations" className="bg-ivory">
    <SectionHeading
      subtitle="5-Star Luxury"
      title="Where Comfort Meets Devotion"
      description="Reside in the most prestigious hotels overlooking the Haram, where every detail is designed for your peace and tranquility."
    />
    <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative rounded-sm overflow-hidden shadow-elegant"
      >
        <img src={luxurySuite} alt="Luxury hotel suite with mosque view" className="w-full h-[400px] object-cover" />
        <div className="absolute bottom-0 left-0 right-0 gradient-hero p-6">
          <p className="font-display text-cream text-xl">Makkah Clock Royal Tower</p>
          <p className="font-body text-gold text-sm tracking-widest uppercase mt-1">Presidential Suite</p>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="magnetic-card bg-card p-6 rounded-sm gold-border"
          >
            <f.icon size={28} className="text-gold mb-3" />
            <h4 className="font-display text-base font-semibold mb-2">{f.label}</h4>
            <p className="font-body text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default AccommodationsSection;
