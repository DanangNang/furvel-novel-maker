"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    BookOpen,
    ChevronDown,
    LogIn,
    LogOut,
    Settings,
    User,
    UserCheck,
    UserPlus,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/components/auth/AuthProvider";

export function Topbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, isLoggedIn, loginAsDemoUser, logout } = useAuth();
    const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

    const showTempFeedback = (msg: string) => {
        setFeedbackMessage(msg);
        setTimeout(() => setFeedbackMessage(null), 2600);
    };

    return (
        <header className="sticky top-0 z-40 border-b border-[#E6E6EA] bg-[#FFFFFF]">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
                {/* Left Side: Furvel Wordmark */}
                <Link
                    href="/"
                    className="group inline-flex items-center gap-2 rounded-md text-xl font-bold tracking-tight text-[#25213B] transition-colors hover:text-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                >
                    <BookOpen
                        className="h-5 w-5 text-[#6C63FF] transition-transform duration-200 group-hover:scale-105"
                        aria-hidden="true"
                    />
                    <span>Furvel</span>
                </Link>

                {/* Right Side: Community, About & Account */}
                <nav
                    aria-label="Primary Navigation"
                    className="flex items-center gap-5 sm:gap-7"
                >
                    <Link
                        href="/community"
                        className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] ${pathname === "/community"
                                ? "text-[#6C63FF]"
                                : "text-[#25213B] hover:text-[#6C63FF]"
                            }`}
                    >
                        Community
                    </Link>

                    <Link
                        href="/about"
                        className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF] ${pathname === "/about"
                                ? "text-[#6C63FF]"
                                : "text-[#25213B] hover:text-[#6C63FF]"
                            }`}
                    >
                        About
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            aria-label="Account menu"
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E6E6EA] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#25213B] transition-colors hover:border-[#6C63FF] hover:text-[#6C63FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C63FF]"
                        >
                            <span>Account</span>
                            <ChevronDown
                                className="h-3.5 w-3.5 text-[#777777]"
                                aria-hidden="true"
                            />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="end"
                            className="w-52 rounded-xl border border-[#E6E6EA] bg-[#FFFFFF] p-1.5 text-[#252525] shadow-sm"
                        >
                            {isLoggedIn && user ? (
                                <>
                                    <DropdownMenuLabel className="px-2.5 py-1.5">
                                        <p className="text-sm font-medium text-[#25213B]">
                                            {user.name}
                                        </p>
                                        <p className="text-xs font-normal text-[#777777]">
                                            {user.username}
                                        </p>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator className="bg-[#E6E6EA]" />
                                    <DropdownMenuItem
                                        onClick={() =>
                                            showTempFeedback(
                                                `Signed in as ${user.name} (${user.username})`
                                            )
                                        }
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-sm text-[#252525] focus:bg-[#F7F7FA] focus:text-[#6C63FF]"
                                    >
                                        <User className="mr-2 h-4 w-4 text-[#777777]" />
                                        Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() =>
                                            showTempFeedback(
                                                "Account settings are simulated in this preview."
                                            )
                                        }
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-sm text-[#252525] focus:bg-[#F7F7FA] focus:text-[#6C63FF]"
                                    >
                                        <Settings className="mr-2 h-4 w-4 text-[#777777]" />
                                        Settings
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-[#E6E6EA]" />
                                    <DropdownMenuItem
                                        onClick={() => {
                                            logout();
                                            router.push("/");
                                        }}
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-sm text-red-600 focus:bg-red-50 focus:text-red-700"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Logout
                                    </DropdownMenuItem>
                                </>
                            ) : (
                                <>
                                    <DropdownMenuItem
                                        onClick={() => router.push("/login")}
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-sm text-[#252525] focus:bg-[#F7F7FA] focus:text-[#6C63FF]"
                                    >
                                        <LogIn className="mr-2 h-4 w-4 text-[#777777]" />
                                        Login
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() => router.push("/signup")}
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-sm text-[#252525] focus:bg-[#F7F7FA] focus:text-[#6C63FF]"
                                    >
                                        <UserPlus className="mr-2 h-4 w-4 text-[#777777]" />
                                        Sign Up
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-[#E6E6EA]" />
                                    <DropdownMenuItem
                                        onClick={() => loginAsDemoUser()}
                                        className="cursor-pointer rounded-lg px-2.5 py-2 text-xs text-[#6C63FF] focus:bg-[#F7F7FA] focus:text-[#6C63FF]"
                                    >
                                        <UserCheck className="mr-2 h-4 w-4" />
                                        Simulate Logged In (User)
                                    </DropdownMenuItem>
                                </>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </nav>
            </div>


            {feedbackMessage && (
                <div
                    role="status"
                    className="border-t border-[#E6E6EA] bg-[#F7F7FA] px-4 py-2 text-center text-xs font-medium text-[#25213B]"
                >
                    {feedbackMessage}
                </div>
            )}
        </header>
    );
}