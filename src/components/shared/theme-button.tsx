import { useSelector } from "@tanstack/react-store";
import { Moon, Sun } from "lucide-react";
import { themeStore, toggleTheme } from "#/store/theme-store";

export function ToggleThemeButton() {
    const theme = useSelector(themeStore, (state) => state.theme);

    return (
        <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-muted"
        aria-label="Toggle theme"
        >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>
    );
}
