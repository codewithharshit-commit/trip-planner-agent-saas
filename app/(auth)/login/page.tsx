"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AuthCard from "@/components/auth/AuthCard";
import Input from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
    const router = useRouter();
    const supabase = createClient();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        setLoading(false);

        if (error) {
            setError(error.message);
            return;
        }

        router.push("/dashboard");
    }

    return (
        <AuthCard
            title="Welcome Back"
            subtitle="Sign in to continue your journey."
        >
            <form onSubmit={handleLogin} className="space-y-4">
                <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button
                    onClick={(e) => handleLogin(e)}
                    className="
    h-11
    rounded-xl
    bg-red-500
    hover:bg-red-600
    text-white
    font-medium
    px-6
    transition-all
    duration-300
    hover:scale-105
  "
                >
                    {loading ? "Signing In..." : "Sign In"}
                </Button>
            </form>
        </AuthCard>
    );
}
