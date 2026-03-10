import SectionWrapper from "../SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 15000, suffix: "+", label: "Visas Processed" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
  { value: 12, suffix: "", label: "Years of Excellence" },
  { value: 50, suffix: "+", label: "Scholar Partners" },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl font-bold text-gold">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const CountersSection = () => (
  <SectionWrapper className="bg-foreground">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
          className="text-center"
        >
          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          <p className="font-body text-sm text-cream/60 tracking-widest uppercase mt-3">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default CountersSection;
