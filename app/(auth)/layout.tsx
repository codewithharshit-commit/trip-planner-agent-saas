import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="relative min-h-screen overflow-hidden bg-white dark:bg-black">
            {/* Background Glow */}
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />
            <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />

            <div className="relative flex min-h-screen items-center justify-center p-6">
                {children}
            </div>
        </main>
    );
}
