"use client";

import { motion } from "framer-motion";
import { Route, Wallet, Users } from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Complete itineraries",
    body: "Day-by-day plans built around how you actually want to travel — not a generic top-10 list.",
  },
  {
    icon: Wallet,
    title: "Budget aware",
    body: "Every recommendation respects the number you gave it, down to the last hotel night.",
  },
  {
    icon: Users,
    title: "Built for groups",
    body: "Plan together in real time, vote on options, and split costs without the group chat chaos.",
  },
];

export default function Features() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 pb-32 pt-8 sm:px-10">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line-light dark:border-line-dark sm:grid-cols-3">
        {features.map(({ icon: Icon, title, body }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            className="bg-mist/50 p-7 dark:bg-charcoal/40"
          >
            <Icon size={18} className="text-ember" />
            <h3 className="mt-4 text-[15px] font-medium text-ink dark:text-paper">
              {title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink/55 dark:text-paper/55">
              {body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
