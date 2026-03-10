import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const distances = [
  { hotel: "Makkah Clock Royal Tower", steps: "50", label: "Steps to Haram" },
  { hotel: "Raffles Makkah Palace", steps: "120", label: "Steps to Haram" },
  { hotel: "The Oberoi Madina", steps: "200", label: "Steps to Prophet's Mosque" },
  { hotel: "Dar Al Tawhid Intercontinental", steps: "80", label: "Steps to Haram" },
];

const DistanceSection = () => (
  <SectionWrapper className="bg-foreground">
    <SectionHeading
      light
      subtitle="Proximity Matters"
      title="Steps Away from the Sacred"
      description="Our handpicked accommodations ensure you spend less time traveling and more time in spiritual devotion."
    />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
      {distances.map((d, i) => (
        <motion.div
          key={d.hotel}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
          className="text-center p-6"
        >
          <MapPin size={20} className="text-gold mx-auto mb-3" />
          <p className="font-display text-5xl font-bold text-gold mb-1">{d.steps}</p>
          <p className="font-body text-xs tracking-[0.2em] uppercase text-cream/50 mb-3">{d.label}</p>
          <p className="font-body text-sm text-cream/80">{d.hotel}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default DistanceSection;
