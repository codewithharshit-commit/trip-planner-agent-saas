"use client";

import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { LayoutDashboard, Map, Heart, Settings, LogOut } from "lucide-react";

type UserProfileProps = {
    user: User;
};

export default function UserProfile({ user }: UserProfileProps) {
    const router = useRouter();
    const supabase = createClient();

    const fullName =
        user.user_metadata?.full_name ||
        user.email?.split("@")[0] ||
        "Traveler";

    const initials = fullName
        .split(" ")
        .map((word: string) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    async function handleLogout() {
        await supabase.auth.signOut();

        router.refresh();
        router.push("/");
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Avatar className="h-10 w-10 cursor-pointer border border-border transition hover:scale-105">
                    <AvatarFallback className="bg-red-500 text-white font-semibold">
                        {initials}
                    </AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-72 rounded-2xl">
                {/* User Info */}
                <div className="px-3 py-3">
                    <p className="font-semibold">{fullName}</p>

                    <p className="text-sm text-muted-foreground truncate">
                        {user.email}
                    </p>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/trips")}>
                    <Map className="mr-2 h-4 w-4" />
                    My Trips
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/favorites")}>
                    <Heart className="mr-2 h-4 w-4" />
                    Favorites
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout} variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
