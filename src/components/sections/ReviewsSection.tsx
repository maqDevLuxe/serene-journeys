import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Abdullah Al-Mahmoud",
    location: "Dubai, UAE",
    text: "An extraordinary experience that exceeded every expectation. The spiritual guidance combined with five-star comfort made our Hajj truly unforgettable.",
    rating: 5,
  },
  {
    name: "Sarah Thompson",
    location: "London, UK",
    text: "From the moment we arrived, every detail was flawless. The proximity to the Haram and the scholar-led sessions deepened our spiritual connection immensely.",
    rating: 5,
  },
  {
    name: "Dr. Ahmed Bashir",
    location: "Toronto, Canada",
    text: "As a family of seven, we were worried about logistics. VIP Hajj handled everything with such grace and professionalism. Truly a premium service.",
    rating: 5,
  },
];

const ReviewsSection = () => (
  <SectionWrapper className="bg-ivory">
    <SectionHeading
      subtitle="Pilgrim Testimonials"
      title="Spiritual Reflections"
      description="Hear from pilgrims whose lives were transformed by their sacred journey with us."
    />
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {reviews.map((review, i) => (
        <motion.div
          key={review.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.7 }}
          className="magnetic-card bg-card rounded-sm gold-border p-8"
        >
          <Quote size={24} className="text-gold/30 mb-4" />
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
            "{review.text}"
          </p>
          <div className="flex gap-1 mb-4">
            {Array.from({ length: review.rating }).map((_, j) => (
              <Star key={j} size={14} className="fill-gold text-gold" />
            ))}
          </div>
          <div className="gold-divider !mx-0 !w-8 mb-4" />
          <p className="font-display text-sm font-semibold">{review.name}</p>
          <p className="font-body text-xs text-muted-foreground">{review.location}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default ReviewsSection;
