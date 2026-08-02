import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <main className="relative">
            <Navbar user={user} />
            <Hero />
            <Features />
            <footer className="relative z-10 border-t border-line-light py-8 text-center text-[12px] text-ink/40 dark:border-line-dark dark:text-paper/40">
                © {new Date().getFullYear()} Minionite. All rights reserved.
            </footer>
        </main>
    );
}
