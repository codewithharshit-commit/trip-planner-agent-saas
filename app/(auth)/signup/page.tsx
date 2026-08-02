"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AuthCard from "@/components/auth/AuthCard";
import Input from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
    const supabase = createClient();
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();

        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (form.password.length < 6) {
            setError("Password should be at least 6 characters.");
            return;
        }

        setLoading(true);

        const { error } = await supabase.auth.signUp({
            email: form.email,
            password: form.password,
            options: {
                data: {
                    full_name: form.name,
                },
            },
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
            title="Create your account"
            subtitle="Start planning smarter with Minionite."
        >
            <form onSubmit={handleSignup} className="space-y-4">
                <Input
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            name: e.target.value,
                        })
                    }
                />

                <Input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            email: e.target.value,
                        })
                    }
                />

                <Input
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            password: e.target.value,
                        })
                    }
                />

                <Input
                    type="password"
                    placeholder="Confirm Password"
                    value={form.confirmPassword}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            confirmPassword: e.target.value,
                        })
                    }
                />

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button disabled={loading} onClick={(e) => handleSignup(e)}>
                    {loading ? "Creating account..." : "Create Account"}
                </Button>
            </form>
        </AuthCard>
    );
}
