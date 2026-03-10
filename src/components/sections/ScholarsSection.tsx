import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const scholars = [
  {
    name: "Sheikh Ahmad Al-Rashid",
    title: "Senior Islamic Scholar",
    specialty: "Hajj Rites & Fiqh",
    experience: "25+ Years",
  },
  {
    name: "Dr. Fatima Al-Zahra",
    title: "Spiritual Guide",
    specialty: "Women's Spiritual Development",
    experience: "18+ Years",
  },
  {
    name: "Sheikh Omar Bin Saleh",
    title: "Quran & Hadith Expert",
    specialty: "Tafseer & Seerah",
    experience: "30+ Years",
  },
  {
    name: "Dr. Yusuf Al-Qahtani",
    title: "Historical Guide",
    specialty: "Islamic History & Heritage",
    experience: "20+ Years",
  },
];

const ScholarsSection = () => (
  <SectionWrapper id="scholars" className="bg-background">
    <SectionHeading
      subtitle="Guided with Wisdom"
      title="Renowned Scholar Guides"
      description="Learn from distinguished scholars who will enrich your pilgrimage with deep spiritual insights and guidance."
    />
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {scholars.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.6 }}
          className="magnetic-card bg-card rounded-sm gold-border p-6 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-ivory mx-auto mb-4 flex items-center justify-center">
            <BookOpen size={28} className="text-gold" />
          </div>
          <h4 className="font-display text-base font-semibold">{s.name}</h4>
          <p className="font-body text-xs text-gold tracking-widest uppercase mt-1">{s.title}</p>
          <div className="gold-divider my-4 !w-8" />
          <p className="font-body text-sm text-muted-foreground">{s.specialty}</p>
          <p className="font-body text-xs text-muted-foreground/60 mt-2">{s.experience}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default ScholarsSection;
