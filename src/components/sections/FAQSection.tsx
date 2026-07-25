"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { faq } from "@/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface CategoryGroup {
  category: string;
  items: AccordionItem[];
}

export function FAQSection() {
  const groups = useMemo<CategoryGroup[]>(() => {
    const map = new Map<string, AccordionItem[]>();
    faq.forEach((item, index) => {
      const existing = map.get(item.category) ?? [];
      existing.push({
        id: `faq-${index}`,
        title: item.question,
        content: item.answer,
      });
      map.set(item.category, existing);
    });
    return Array.from(map.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  }, []);

  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          align="center"
          subtitle="Everything you need to know about ClutchD."
        >
          Frequently asked questions
        </SectionHeading>

        <div className="mt-16 space-y-12">
          {groups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: groupIndex * 0.1,
                ease: [0.16, 1, 0.3, 1],
                duration: 0.5,
              }}
            >
              <h3 className="font-display text-lg text-primary">
                {group.category}
              </h3>
              <div className="mt-4">
                <Accordion items={group.items} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
