import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    // priority: localStorage -> prefers-color-scheme -> default light
    try {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => setIsDark(!isDark)}
        className="btn-primary inline-flex items-center gap-2 px-3 py-2 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-primary-300"
        aria-pressed={isDark}
        aria-label="Alternar tema"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
        <span className="text-sm font-medium"> {isDark ? "Light" : "Dark"} </span>
      </button>
    </div>
  );
}
