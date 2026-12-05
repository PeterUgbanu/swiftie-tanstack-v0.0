import { createStore } from "@tanstack/store";

export type Theme = "light" | "dark";
export const themeStore = createStore({ theme: "light" as Theme, });

export const toggleTheme = () => {
    themeStore.setState((state) => ({
        theme: state.theme === "light" ? "dark" : "light",
    }));

    const theme = themeStore.state.theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("swiftie-theme", theme);
};
