import React from "react";
import { motion } from "framer-motion";

const Section = ({ id, children, className = "" }) => {
  return (
    <motion.section
      id={id}
      className={`mx-auto max-w-7xl px-[5px] py-10 md:py-16 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};

export default Section;
