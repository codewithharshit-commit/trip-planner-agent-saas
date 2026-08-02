"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import ChatAnimation from "./ChatAnimation";
import FloatingCards from "./FloatingCards";
import ScrollIndicator from "./ScrollIndicator";

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-16">
      <FloatingCards />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 px-3.5 py-1.5 text-[12px] font-medium text-ink/60 dark:border-paper/15 dark:text-paper/60"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          Now planning trips in 190+ countries
        </motion.span>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="max-w-3xl text-[42px] leading-[1.08] tracking-tight text-ink dark:text-paper sm:text-6xl md:text-[76px]"
        >
          Your <em className="font-display italic text-ember">AI travel</em>
          <br className="hidden sm:block" /> companion
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="mt-6 max-w-lg text-[16px] leading-relaxed text-ink/60 dark:text-paper/60 sm:text-lg"
        >
          Discover hotels, uncover hidden destinations, and build a complete
          itinerary — all from a single conversation.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.3}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button className="group relative overflow-hidden rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-paper shadow-[0_18px_40px_-15px_rgba(255,59,48,0.5)] transition-transform duration-300 hover:scale-[1.03] dark:bg-paper dark:text-ink">
            <span className="relative z-10">Start Planning</span>
            <span className="absolute inset-0 -z-0 bg-gradient-to-r from-ember to-ember-deep opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>

          <button className="group flex items-center gap-2 rounded-full border border-ink/12 px-6 py-3.5 text-[15px] font-medium text-ink/80 transition-all duration-300 hover:border-ink/25 hover:text-ink dark:border-paper/18 dark:text-paper/80 dark:hover:border-paper/35 dark:hover:text-paper">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink/[0.06] transition-colors group-hover:bg-ember/15 dark:bg-paper/10">
              <Play size={10} className="ml-0.5 fill-current text-ember" />
            </span>
            Watch Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 w-full"
        >
          <ChatAnimation />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
