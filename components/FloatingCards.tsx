"use client";

import { motion } from "framer-motion";
import {
  Hotel,
  Plane,
  MapPin,
  CalendarDays,
  Luggage,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

type Item = {
  icon: LucideIcon;
  label: string;
  className: string;
  animClass: string;
  tilt: number;
  delay: number;
};

const items: Item[] = [
  {
    icon: Hotel,
    label: "Shibuya Sky Hotel",
    className: "left-[4%] top-[18%] hidden lg:flex",
    animClass: "animate-float-slow",
    tilt: -6,
    delay: 0,
  },
  {
    icon: Plane,
    label: "NRT → HND",
    className: "right-[4%] top-[14%] hidden lg:flex",
    animClass: "animate-float",
    tilt: 8,
    delay: 0.4,
  },
  {
    icon: MapPin,
    label: "Kyoto, Japan",
    className: "left-[8%] bottom-[16%] hidden md:flex",
    animClass: "animate-float-slower",
    tilt: 5,
    delay: 0.8,
  },
  {
    icon: CalendarDays,
    label: "7 day itinerary",
    className: "right-[9%] bottom-[22%] hidden md:flex",
    animClass: "animate-float-slow",
    tilt: -4,
    delay: 1.1,
  },
  {
    icon: Luggage,
    label: "Packed & ready",
    className: "left-[16%] top-[62%] hidden xl:flex",
    animClass: "animate-float",
    tilt: 3,
    delay: 1.4,
  },
  {
    icon: Sparkles,
    label: "AI optimized",
    className: "right-[16%] top-[58%] hidden xl:flex",
    animClass: "animate-float-slower",
    tilt: -8,
    delay: 1.7,
  },
];

export default function FloatingCards() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      {items.map(({ icon: Icon, label, className, animClass, tilt, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 + delay, ease: "easeOut" }}
          className={`absolute ${className}`}
        >
          <div
            style={{ "--tilt": `${tilt}deg` } as CSSProperties}
            className={`glass ticket-edge flex items-center gap-2 rounded-2xl px-3.5 py-2.5 opacity-60 shadow-lg ${animClass}`}
          >
            <Icon size={14} className="text-ember" />
            <span className="whitespace-nowrap font-mono text-[11px] text-ink/70 dark:text-paper/70">
              {label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
