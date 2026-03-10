import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const partners = [
  "Saudi Airlines", "Fairmont Hotels", "Hilton Makkah", "Raffles Makkah",
  "Dar Al Tawhid", "Swissôtel Al Maqam", "Pullman ZamZam",
];

const PartnersSection = () => (
  <SectionWrapper className="bg-cream">
    <SectionHeading
      subtitle="Trusted By The Best"
      title="Royal Hospitality Partners"
      description="We collaborate exclusively with the finest luxury hospitality brands to ensure your pilgrimage is nothing short of extraordinary."
    />
    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
      {partners.map((partner, i) => (
        <motion.div
          key={partner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
          className="flex items-center gap-2 text-muted-foreground/60 hover:text-gold transition-colors duration-500"
        >
          <Star size={14} className="text-gold/40" />
          <span className="font-display text-sm md:text-base tracking-widest uppercase">{partner}</span>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default PartnersSection;
