"use client";

const ACTIVE_SESSION_KEY = "deep-personality-active-session-token";

export async function setActiveSessionToken(token: string) {
  try {
    const { Preferences } = await import("@capacitor/preferences");
    await Preferences.set({ key: ACTIVE_SESSION_KEY, value: token });
  } catch {
    if (typeof window !== "undefined") {
      localStorage.setItem(ACTIVE_SESSION_KEY, token);
    }
  }
}

export async function getActiveSessionToken(): Promise<string | null> {
  try {
    const { Preferences } = await import("@capacitor/preferences");
    const value = await Preferences.get({ key: ACTIVE_SESSION_KEY });
    return value.value ?? null;
  } catch {
    if (typeof window !== "undefined") {
      return localStorage.getItem(ACTIVE_SESSION_KEY);
    }
    return null;
  }
}

export async function clearActiveSessionToken() {
  try {
    const { Preferences } = await import("@capacitor/preferences");
    await Preferences.set({ key: ACTIVE_SESSION_KEY, value: "" });
  } catch {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
  }
}
