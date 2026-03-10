import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const ContactFooter = () => {
  const [email, setEmail] = useState("");

  return (
    <>
      <section id="contact" className="bg-foreground section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-gold-light mb-4">
              Begin Your Sacred Journey
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-cream mb-6">
              Request Your Personal Itinerary
            </h2>
            <div className="gold-divider mb-6" />
            <p className="font-body text-lg text-cream/70 mb-10 max-w-xl mx-auto">
              Our dedicated concierge team will craft a bespoke pilgrimage experience tailored to your spiritual aspirations and comfort preferences.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 font-body text-sm bg-cream/10 border border-gold/30 text-cream placeholder:text-cream/40 px-6 py-4 rounded-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="gradient-gold text-foreground font-body text-sm font-semibold px-8 py-4 rounded-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:shadow-gold transition-all duration-300"
              >
                Get Started <ArrowRight size={16} />
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {[
                { icon: Phone, label: "+966 12 345 6789", sub: "24/7 Concierge" },
                { icon: Mail, label: "concierge@viphajj.com", sub: "Personal Assistance" },
                { icon: MapPin, label: "Jeddah, Saudi Arabia", sub: "Head Office" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <item.icon size={20} className="text-gold mx-auto mb-2" />
                  <p className="font-body text-cream text-sm">{item.label}</p>
                  <p className="font-body text-cream/50 text-xs">{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-foreground border-t border-gold/10 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="VIP Hajj & Umrah" className="h-8 w-8" />
            <span className="font-display text-cream text-sm tracking-wider">VIP Hajj & Umrah</span>
          </div>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((link) => (
              <a key={link} href="#" className="font-body text-xs text-cream/50 hover:text-gold transition-colors tracking-wider uppercase">
                {link}
              </a>
            ))}
          </div>
          <p className="font-body text-xs text-cream/30">
            © 2026 VIP Hajj & Umrah. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
