"use client";

import { motion } from "motion/react";

interface TimelineNodeProps {
  number: number;
  title: string;
  description: string;
  index: number;
}

export function TimelineNode({
  number,
  title,
  description,
  index,
}: TimelineNodeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.15, duration: 0.5, ease: "easeOut" }}
      className="flex gap-6"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.15 + 0.2,
            type: "spring",
            stiffness: 200,
            damping: 15,
          }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary bg-background text-sm font-medium text-primary"
        >
          {number}
        </motion.div>
        {index < 2 && (
          <div className="mt-1 h-full w-px bg-border-default" />
        )}
      </div>
      <div className="pb-12">
        <h3 className="font-display text-lg text-text-primary">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
