import React from 'react';
import { motion } from 'framer-motion';

const faqs = [
  { q: "Who can participate?", a: "The fest is open to all students from any recognized engineering college or university." },
  { q: "Is registration free?", a: "Registration fees vary by event. Please check the individual event details for more information." },
  { q: "How do I register for events?", a: "You can register by clicking the 'Register Now' button on the home page or within the Events section." },
  { q: "What should I bring for the hackathon?", a: "Bring your laptop, chargers, and anything else you need to build your project. We'll provide high-speed internet and power." },
  { q: "Can I participate in multiple events?", a: "Yes, as long as the schedules for the events don't overlap." },
  { q: "Whom to contact for queries?", a: "You can reach out to our team via the 'Contact' command in the terminal or the footer links." },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-cyber-dark">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-black font-orbitron mb-4"
          >
            SYSTEM <span className="text-cyber-pink">FAQ</span>
          </motion.h2>
          <div className="w-24 h-1 bg-cyber-pink mx-auto rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-6 rounded-xl border-opacity-10 hover:border-opacity-30 border-cyber-pink group transition-all"
            >
              <h3 className="text-lg font-bold font-orbitron text-cyber-pink mb-2 flex items-center gap-3">
                <span className="opacity-50 text-xs">0{idx + 1}</span> {faq.q}
              </h3>
              <p className="text-gray-400 font-inter leading-relaxed">
                {faq.a}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
