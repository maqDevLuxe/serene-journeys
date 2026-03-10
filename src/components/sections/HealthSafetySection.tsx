import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { Heart, ShieldCheck, Stethoscope, Phone } from "lucide-react";

const items = [
  { icon: Stethoscope, title: "On-Call Medical Team", desc: "24/7 access to medical professionals throughout your journey" },
  { icon: ShieldCheck, title: "Comprehensive Insurance", desc: "Full travel and health insurance coverage for complete peace of mind" },
  { icon: Heart, title: "Wellness Programs", desc: "Pre-departure health screenings and wellness consultations" },
  { icon: Phone, title: "Emergency Hotline", desc: "Dedicated emergency line with multilingual support" },
];

const HealthSafetySection = () => (
  <SectionWrapper className="bg-background">
    <SectionHeading
      subtitle="Your Wellbeing First"
      title="Premium Health & Safety"
      description="Your health and safety are paramount. We ensure world-class medical support and comprehensive coverage throughout your pilgrimage."
    />
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.6 }}
          className="text-center p-6"
        >
          <div className="w-16 h-16 rounded-full bg-ivory mx-auto mb-4 flex items-center justify-center shadow-elegant">
            <item.icon size={28} className="text-gold" />
          </div>
          <h4 className="font-display text-base font-semibold mb-2">{item.title}</h4>
          <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default HealthSafetySection;
