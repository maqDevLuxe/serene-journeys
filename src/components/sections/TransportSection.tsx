import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { Car, Shield, Clock, Users } from "lucide-react";

const vehicles = [
  { name: "Mercedes S-Class", type: "Private Sedan", capacity: "Up to 3 guests", img: "🚗" },
  { name: "GMC Yukon Denali", type: "Luxury SUV", capacity: "Up to 6 guests", img: "🚙" },
  { name: "Mercedes V-Class", type: "VIP Van", capacity: "Up to 7 guests", img: "🚐" },
];

const TransportSection = () => (
  <SectionWrapper id="transport" className="bg-cream">
    <SectionHeading
      subtitle="Travel in Grace"
      title="Private Luxury Transport"
      description="From airport arrival to every sacred site, travel in the comfort and privacy of our premium fleet."
    />
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
      {vehicles.map((v, i) => (
        <motion.div
          key={v.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.6 }}
          className="magnetic-card bg-card rounded-sm gold-border p-8 text-center"
        >
          <span className="text-5xl block mb-4">{v.img}</span>
          <h4 className="font-display text-lg font-semibold">{v.name}</h4>
          <p className="font-body text-sm text-gold tracking-widest uppercase mt-1">{v.type}</p>
          <p className="font-body text-sm text-muted-foreground mt-3">{v.capacity}</p>
        </motion.div>
      ))}
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
      {[
        { icon: Car, label: "Premium Fleet" },
        { icon: Shield, label: "Licensed Drivers" },
        { icon: Clock, label: "24/7 Available" },
        { icon: Users, label: "Group & Private" },
      ].map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex flex-col items-center text-center"
        >
          <item.icon size={24} className="text-gold mb-2" />
          <span className="font-body text-sm text-muted-foreground">{item.label}</span>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default TransportSection;
