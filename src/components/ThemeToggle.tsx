import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-20 right-4 md:top-24 md:right-6 z-[60] h-10 w-10 md:h-12 md:w-12 rounded-full border border-border bg-card shadow-[0_12px_30px_rgba(15,23,42,0.18)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center"
      title="Toggle Theme"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 md:h-6 md:w-6 text-primary" />
      ) : (
        <Moon className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
      )}
    </button>
  )
}
