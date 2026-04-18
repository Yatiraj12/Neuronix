import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function PortfolioCard({ title, category, image, description, index = 0, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden cursor-pointer glass-card"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-between p-5">
          <div>
            <p className="text-xs text-primary font-medium uppercase tracking-wider">{category}</p>
            <h3 className="text-lg font-semibold font-heading text-foreground mt-1">{title}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-sm">
            <ExternalLink size={16} className="text-primary" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <span className="text-xs text-primary font-medium uppercase tracking-wider">{category}</span>
        <h3 className="text-base font-semibold font-heading text-foreground mt-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{description}</p>
      </div>
    </motion.div>
  );
}