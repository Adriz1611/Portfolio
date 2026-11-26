"use client";

import { useTheme } from "next-themes";
export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      className="switch"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch light and dark theme"
    >
      <span aria-hidden="true">◐</span> Theme
    </button>
  );
}
