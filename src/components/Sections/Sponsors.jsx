import React from 'react';
import { motion } from 'framer-motion';

const sponsors = [
  { name: 'Nvidia', logo: 'https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg' },
  { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg' },
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
  { name: 'Intel', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Intel_logo_%282020%29.svg' },
  { name: 'AMD', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg' },
  { name: 'Unity', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Unity_Technologies_logo.svg' },
];

const Sponsors = () => {
  return (
    <section className="py-24 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center">
          {sponsors.map((sp) => (
            <motion.div
              key={sp.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.5 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              viewport={{ once: true }}
              className="w-32 h-12 flex items-center justify-center grayscale brightness-200 hover:grayscale-0 hover:brightness-100 transition-all duration-300"
            >
              <img src={sp.logo} alt={sp.name} className="max-w-full max-h-full object-contain" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
