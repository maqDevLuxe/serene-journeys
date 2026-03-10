import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../SectionHeading";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    title: "Essential Hajj Preparation Guide",
    excerpt: "A comprehensive guide to preparing your mind, body, and soul for the sacred pilgrimage.",
    date: "March 2026",
    category: "Hajj",
  },
  {
    title: "Understanding the Rituals of Umrah",
    excerpt: "Step-by-step walkthrough of every Umrah ritual with spiritual reflections.",
    date: "February 2026",
    category: "Umrah",
  },
  {
    title: "What to Pack for Your Pilgrimage",
    excerpt: "The ultimate packing list curated for comfort and spiritual readiness.",
    date: "January 2026",
    category: "Travel Tips",
  },
];

const BlogSection = () => (
  <SectionWrapper id="blog" className="bg-cream">
    <SectionHeading
      subtitle="Knowledge & Preparation"
      title="Pilgrimage Insights"
      description="Prepare for your sacred journey with expert guidance, spiritual wisdom, and practical travel advice."
    />
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {posts.map((post, i) => (
        <motion.article
          key={post.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.6 }}
          className="magnetic-card bg-card rounded-sm gold-border overflow-hidden group cursor-pointer"
        >
          <div className="h-2 gradient-gold" />
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-body text-xs tracking-widest uppercase text-gold">{post.category}</span>
              <span className="text-muted-foreground/30">•</span>
              <span className="font-body text-xs text-muted-foreground flex items-center gap-1">
                <Calendar size={12} />
                {post.date}
              </span>
            </div>
            <h4 className="font-display text-lg font-semibold mb-3 group-hover:text-gold transition-colors duration-300">
              {post.title}
            </h4>
            <p className="font-body text-sm text-muted-foreground mb-4">{post.excerpt}</p>
            <span className="font-body text-sm text-gold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
              Read More <ArrowRight size={14} />
            </span>
          </div>
        </motion.article>
      ))}
    </div>
  </SectionWrapper>
);

export default BlogSection;
