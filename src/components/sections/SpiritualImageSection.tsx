import { motion } from "framer-motion";
import spiritualImage from "@/assets/spiritual-journey.jpg";

const SpiritualImageSection = () => (
  <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1.1 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      <img
        src={spiritualImage}
        alt="Magnificent Islamic architecture with golden details"
        className="w-full h-full object-cover"
      />
    </motion.div>
    <div className="absolute inset-0 gradient-hero flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center px-4"
      >
        <p className="font-arabic text-2xl md:text-4xl text-gold mb-4">
          وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ
        </p>
        <p className="font-body text-cream/80 text-lg italic">
          "And complete the Hajj and Umrah for Allah." — Surah Al-Baqarah 2:196
        </p>
      </motion.div>
    </div>
  </section>
);

export default SpiritualImageSection;
