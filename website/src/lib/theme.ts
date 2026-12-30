/** Runs before hydration. The page is dark unless the reader chose light. */
export const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
        localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
        // storage is blocked: the theme still applies until the page is reloaded
    }
}
