"use client";

import { useThemeStore } from "@/hooks/use-theme-store";

export default function SettingsPage() {
  const { theme, setTheme } = useThemeStore();

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p>Theme preference: {theme}</p>
      <div className="flex gap-2">
        {(["light", "dark", "system"] as const).map((mode) => (
          <button key={mode} onClick={() => setTheme(mode)} className="rounded border px-3 py-1">
            {mode}
          </button>
        ))}
      </div>
    </main>
  );
}
