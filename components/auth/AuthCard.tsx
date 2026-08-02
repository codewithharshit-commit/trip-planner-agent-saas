import { ReactNode } from "react";

type Props = {
    title: string;
    subtitle: string;
    children: ReactNode;
};

export default function AuthCard({ title, subtitle, children }: Props) {
    return (
        <div className="glass w-full max-w-md rounded-3xl border p-8 shadow-2xl">
            <h1 className="text-3xl font-bold">{title}</h1>

            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                {subtitle}
            </p>

            <div className="mt-8">{children}</div>
        </div>
    );
}
