import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export const THEME_KEY = "theme";

// Runs in <head> before first paint so a saved dark choice never flashes light.
export const themeInitScript = `(function(){try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  // Both icons are rendered and CSS picks one, so server and browser markup always match.
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      onClick={toggle}
      aria-label="تغییر حالت روشن و تاریک"
      title="حالت روشن / تاریک"
      className={className}
    >
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </Button>
  );
}
