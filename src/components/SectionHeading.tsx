import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  light?: boolean;
}

const SectionHeading = ({ subtitle, title, description, light }: SectionHeadingProps) => (
  <div className="text-center mb-16">
    {subtitle && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className={`font-body text-sm tracking-[0.3em] uppercase mb-4 ${light ? 'text-gold-light' : 'text-gold'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 ${light ? 'text-cream' : 'text-foreground'}`}>
      {title}
    </h2>
    <div className="gold-divider mb-6" />
    {description && (
      <p className={`font-body text-lg max-w-2xl mx-auto ${light ? 'text-cream/70' : 'text-muted-foreground'}`}>
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
