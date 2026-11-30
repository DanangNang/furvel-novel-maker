"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UserAccount } from "@/types/user";
import { DEFAULT_SIMULATED_USER } from "@/data/users";

interface AuthContextValue {
    user: UserAccount | null;
    isLoggedIn: boolean;
    login: (email: string) => void;
    signup: (payload: { name: string; username: string; email: string }) => void;
    loginWithSocial: (provider: "Google" | "Facebook") => void;
    loginAsDemoUser: () => void;
    logout: () => void;
}

const STORAGE_KEY = "furvel_simulated_user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserAccount | null>(null);

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved) as UserAccount;
                if (parsed && parsed.name) {
                    setUser(parsed);
                }
            }
        } catch {
            window.localStorage.removeItem(STORAGE_KEY);
        }
    }, []);

    const persistUser = (nextUser: UserAccount | null) => {
        setUser(nextUser);
        try {
            if (nextUser) {
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
            } else {
                window.localStorage.removeItem(STORAGE_KEY);
            }
        } catch {
            // Ignore storage quota errors in mock mode
        }
    };

    const login = (email: string) => {
        const cleanEmail = email.trim().toLowerCase();
        persistUser({
            ...DEFAULT_SIMULATED_USER,
            name: "User",
            username: "@user",
            email: cleanEmail || DEFAULT_SIMULATED_USER.email,
        });
    };

    const signup = ({
        name,
        username,
        email,
    }: {
        name: string;
        username: string;
        email: string;
    }) => {
        const formattedUsername = username.startsWith("@")
            ? username.trim().toLowerCase()
            : `@${username.trim().toLowerCase()}`;

        persistUser({
            id: "user-custom",
            name: name.trim() || "User",
            username: formattedUsername,
            email: email.trim().toLowerCase(),
            bio: "Exploring stories on Furvel.",
            novelsCount: 0,
        });
    };

    const loginWithSocial = (provider: "Google" | "Facebook") => {
        persistUser({
            ...DEFAULT_SIMULATED_USER,
            name: "User",
            username: "@user",
            email: `user.${provider.toLowerCase()}@furvel.example`,
        });
    };

    const loginAsDemoUser = () => {
        persistUser(DEFAULT_SIMULATED_USER);
    };

    const logout = () => {
        persistUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoggedIn: Boolean(user),
                login,
                signup,
                loginWithSocial,
                loginAsDemoUser,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}