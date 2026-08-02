"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import UserProfile from "./UserProfile";
import { div } from "framer-motion/client";

type NavbarProps = {
    user: User | null;
};

export default function Navbar({ user }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "glass-nav border-b border-line-light dark:border-line-dark"
                    : "bg-transparent"
            }`}
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
                <span className="font-sans text-[15px] font-semibold tracking-tight text-ink dark:text-paper">
                    Minionite
                </span>

                <div className="flex items-center gap-3">
                    {user ? (
                        <UserProfile user={user} />
                    ) : (
                        <div className="flex items-center gap-3">
                            <ThemeToggle />
                            <button
                                onClick={() => router.push("/login")}
                                className="hidden text-sm font-medium text-ink/70 transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper sm:inline-block"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => router.push("/signup")}
                                className="group relative overflow-hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform duration-300 hover:scale-[1.03] dark:bg-paper dark:text-ink"
                            >
                                <span className="relative z-10">Sign Up</span>
                                <span className="absolute inset-0 -z-0 bg-gradient-to-r from-ember to-ember-deep opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </motion.header>
    );
}
