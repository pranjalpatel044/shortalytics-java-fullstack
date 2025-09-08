import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, desc }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
      className="relative p-[2px] rounded-xl bg-gradient-to-r from-[#7F00FF] to-[#E100FF] shadow-lg shadow-[#7F00FF]/30 hover:shadow-[#E100FF]/50 transition-all"
    >
      <div className="flex flex-col gap-3 px-6 py-8 rounded-xl bg-[#0f172a]/90 backdrop-blur-md">
        <h1 className="text-white text-xl font-bold">{title}</h1>
        <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

export default Card;
