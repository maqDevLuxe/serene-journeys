import { motion } from "framer-motion";
import heroImage from "@/assets/hero-kaaba.jpg";

const HeroSection = () => (
  <section className="relative h-screen overflow-hidden">
    <motion.div
      className="absolute inset-0"
      animate={{ scale: [1, 1.08] }}
      transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
    >
      <img
        src={heroImage}
        alt="The Grand Mosque in Makkah at golden hour"
        className="w-full h-full object-cover"
      />
    </motion.div>

    <div className="absolute inset-0 gradient-hero" />

    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="font-arabic text-2xl md:text-4xl text-gold mb-6"
      >
        بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1.2 }}
        className="font-display text-4xl md:text-6xl lg:text-7xl text-cream font-semibold mb-6 leading-tight"
      >
        Your Sacred Journey,
        <br />
        <span className="text-gold">Elevated</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="font-body text-lg md:text-xl text-cream/80 max-w-2xl mb-10"
      >
        Experience Hajj & Umrah with unparalleled luxury, devotion, and care.
        Premium packages crafted for the discerning pilgrim.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#packages"
          className="gradient-gold text-foreground font-body font-semibold px-10 py-4 rounded-sm tracking-wider uppercase text-sm hover:shadow-gold transition-all duration-300"
        >
          Explore VIP Packages
        </a>
        <a
          href="#contact"
          className="border border-gold/50 text-gold font-body font-semibold px-10 py-4 rounded-sm tracking-wider uppercase text-sm hover:bg-gold/10 transition-all duration-300"
        >
          Request Itinerary
        </a>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center"
      >
        <motion.div className="w-1.5 h-3 bg-gold rounded-full mt-2" />
      </motion.div>
    </motion.div>
  </section>
);

export default HeroSection;
