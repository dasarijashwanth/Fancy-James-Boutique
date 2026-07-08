"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

type AuthState = {
  isAuthenticated: boolean;
  profile: Profile;
  login: (email: string) => void;
  register: (profile: Profile) => void;
  logout: () => void;
};

const DEFAULT_PROFILE: Profile = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      profile: DEFAULT_PROFILE,
      login: (email) =>
        set((s) => ({
          isAuthenticated: true,
          profile: { ...s.profile, email, firstName: s.profile.firstName || "Valued", lastName: s.profile.lastName || "Client" },
        })),
      register: (profile) => set({ isAuthenticated: true, profile }),
      logout: () => set({ isAuthenticated: false }),
    }),
    { name: "fancy-james-auth" }
  )
);
