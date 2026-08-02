"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const USER_MESSAGE = "Plan my trip to Japan for 7 days under $1500.";
const AI_MESSAGE =
  "Found 5 hotels near Shibuya, built a 7-day itinerary, estimated your budget, and shortlisted the best attractions.";

type Phase = "userTyping" | "userPause" | "aiTyping" | "aiPause" | "clearing";

const TYPE_SPEED = 32; // ms per character, user
const AI_TYPE_SPEED = 18; // ms per character, ai (a touch faster, feels instant/smart)
const PAUSE_AFTER_USER = 550;
const PAUSE_AFTER_AI = 2200;
const CLEAR_PAUSE = 500;

export default function ChatAnimation() {
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [phase, setPhase] = useState<Phase>("userTyping");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const clear = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };

    if (phase === "userTyping") {
      if (userText.length < USER_MESSAGE.length) {
        timeoutRef.current = setTimeout(() => {
          setUserText(USER_MESSAGE.slice(0, userText.length + 1));
        }, TYPE_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("userPause"), PAUSE_AFTER_USER);
      }
    } else if (phase === "userPause") {
      timeoutRef.current = setTimeout(() => setPhase("aiTyping"), 400);
    } else if (phase === "aiTyping") {
      if (aiText.length < AI_MESSAGE.length) {
        timeoutRef.current = setTimeout(() => {
          setAiText(AI_MESSAGE.slice(0, aiText.length + 1));
        }, AI_TYPE_SPEED);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("aiPause"), PAUSE_AFTER_AI);
      }
    } else if (phase === "aiPause") {
      timeoutRef.current = setTimeout(() => setPhase("clearing"), 200);
    } else if (phase === "clearing") {
      timeoutRef.current = setTimeout(() => {
        setUserText("");
        setAiText("");
        setPhase("userTyping");
      }, CLEAR_PAUSE);
    }

    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, userText, aiText]);

  const showUserCursor = phase === "userTyping";
  const showAiCursor = phase === "aiTyping";
  const showAiBlock = phase === "aiTyping" || phase === "aiPause" || phase === "clearing";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="glass ticket-edge relative mx-auto w-full max-w-xl rounded-3xl p-5 shadow-[0_30px_80px_-30px_rgba(255,59,48,0.35)] sm:p-7"
    >
      {/* window chrome */}
      <div className="mb-5 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-ember/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15 dark:bg-paper/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15 dark:bg-paper/20" />
        <div className="ml-auto flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest text-ink/40 dark:text-paper/40">
          <Sparkles size={12} className="text-ember" />
          Minionite
        </div>
      </div>

      <div className="flex min-h-[168px] flex-col justify-end gap-4 font-mono text-[13px] leading-relaxed sm:text-[14px]">
        {/* user bubble */}
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-paper dark:bg-paper dark:text-ink">
            {userText}
            {showUserCursor && (
              <span className="ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] animate-blink bg-ember" />
            )}
          </div>
        </div>

        {/* ai bubble */}
        <AnimatePresence>
          {showAiBlock && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex justify-start"
            >
              <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-line-light bg-mist/70 px-4 py-3 text-ink/90 dark:border-line-dark dark:bg-charcoal/70 dark:text-paper/90">
                {aiText}
                {showAiCursor && (
                  <span className="ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] animate-blink bg-ember" />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
