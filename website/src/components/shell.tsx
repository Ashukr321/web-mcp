"use client";

import { Moon, PanelLeft, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import {
    useEffect,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react";
import { localeInfo, localizeUrl, strings, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { LanguageSwitcher } from "./language-switcher";
import { LocaleContext } from "./locale-context";
import { SearchPalette } from "./search-palette";
import { Sidebar } from "./sidebar";
import { ZoomControls } from "./zoom-controls";

export interface NavCategory {
    slug: string;
    title: string;
    docs: {
        url: string;
        title: string;
        group?: string;
        englishTitle: string;
    }[];
}

const iconButton =
    "grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:bg-hover hover:text-text";

const noSubscription = () => () => {};
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

function Brand({ href, onClick }: { href: string; onClick?: () => void }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="flex items-center gap-2 text-sm font-semibold"
        >
            {/* eslint-disable-next-line @next/next/no-img-element -- small static icon */}
            <img
                src="/icons/icon-192x192.png"
                alt=""
                width={24}
                height={24}
                className="rounded"
            />
            {site.name}
        </Link>
    );
}

export function Shell({
    nav,
    locale,
    children,
}: {
    nav: NavCategory[];
    locale: Locale;
    children: ReactNode;
}) {
    const t = strings[locale];
    const home = localizeUrl("/", locale);
    const { lang } = localeInfo[locale];
    const [desktopOpen, setDesktopOpen] = useState(true);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const modifier = useSyncExternalStore(
        noSubscription,
        () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
        () => "Ctrl",
    );

    const closeDrawer = () => setDrawerOpen(false);
    const toggleSidebar = () =>
        isDesktop() ? setDesktopOpen((v) => !v) : setDrawerOpen((v) => !v);

    useEffect(() => {
        // e.code, not e.key: works with Shift held and on other keyboard layouts
        function onKeyDown(event: KeyboardEvent) {
            const target = event.target as HTMLElement;
            const typing =
                target.isContentEditable ||
                /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
            const mod = event.ctrlKey || event.metaKey;
            const toggle = () =>
                isDesktop()
                    ? setDesktopOpen((v) => !v)
                    : setDrawerOpen((v) => !v);
            if (event.code === "Escape") return setDrawerOpen(false);
            if (event.altKey) return;
            if (mod && event.code === "KeyK") setSearchOpen(true);
            else if (mod && !event.shiftKey && event.code === "KeyB") toggle();
            else if (!mod && !typing && event.code === "Slash") {
                if (event.shiftKey) toggle();
                else setSearchOpen(true);
            } else return;
            event.preventDefault();
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    // the root layout says lang="en"; this keeps the page and its portals correct for screen readers
    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    return (
        <LocaleContext value={locale}>
            <div className="flex min-h-dvh" lang={lang}>
                <a
                    href="#content"
                    className="bg-bg sr-only z-50 rounded-lg px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-4"
                >
                    {t.skip}
                </a>

                <aside
                    id="sidebar"
                    inert={!desktopOpen}
                    className={`bg-panel sticky top-0 hidden h-dvh shrink-0 overflow-hidden transition-[width,visibility] duration-300 lg:block ${desktopOpen ? "w-64" : "invisible w-0"}`}
                >
                    <div className="border-line flex h-full w-64 flex-col border-r">
                        <div className="border-line flex h-14 shrink-0 items-center border-b px-4">
                            <Brand href={home} />
                        </div>
                        <Sidebar nav={nav} onNavigate={closeDrawer} />
                    </div>
                </aside>

                <div
                    aria-hidden
                    data-testid="backdrop"
                    onClick={closeDrawer}
                    className={`fixed inset-0 z-30 bg-black/60 transition-opacity duration-300 lg:hidden ${drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                />
                <aside
                    id="drawer"
                    inert={!drawerOpen}
                    className={`border-line bg-panel fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col border-r transition-[translate,visibility] duration-300 lg:hidden ${
                        drawerOpen
                            ? "translate-x-0"
                            : "invisible -translate-x-full"
                    }`}
                >
                    <div className="border-line flex h-14 shrink-0 items-center justify-between border-b px-4">
                        <Brand href={home} onClick={closeDrawer} />
                        <button
                            type="button"
                            aria-label={t.closeSidebar}
                            title={t.closeSidebar}
                            onClick={closeDrawer}
                            className="text-muted hover:text-text rounded p-1"
                        >
                            <X className="size-5" aria-hidden />
                        </button>
                    </div>
                    <Sidebar nav={nav} onNavigate={closeDrawer} />
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="border-line bg-bg sticky top-0 z-20 flex h-14 items-center gap-2 border-b px-3 sm:px-4">
                        <button
                            type="button"
                            aria-label={t.toggleSidebar}
                            title={`${t.toggleSidebar} (${modifier}+B)`}
                            onClick={toggleSidebar}
                            className={iconButton}
                        >
                            <PanelLeft className="size-4" aria-hidden />
                        </button>
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            className="border-line text-muted hover:bg-hover flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border px-3 text-sm transition-colors sm:max-w-xs"
                        >
                            <Search className="size-4 shrink-0" aria-hidden />
                            <span className="truncate">{t.search}</span>
                            <kbd className="border-line ml-auto hidden rounded border px-1.5 font-mono text-xs sm:block">
                                {modifier} K
                            </kbd>
                        </button>
                        <div className="ml-auto flex items-center gap-2">
                            <ZoomControls />
                            <LanguageSwitcher locale={locale} />
                            <button
                                type="button"
                                aria-label={t.toggleTheme}
                                title={t.toggleTheme}
                                onClick={toggleTheme}
                                className={iconButton}
                            >
                                <Sun
                                    className="hidden size-4 dark:block"
                                    aria-hidden
                                />
                                <Moon
                                    className="size-4 dark:hidden"
                                    aria-hidden
                                />
                            </button>
                        </div>
                    </header>
                    <main id="content" className="min-w-0 flex-1">
                        {children}
                    </main>
                </div>

                <SearchPalette
                    nav={nav}
                    open={searchOpen}
                    onOpenChange={setSearchOpen}
                />
            </div>
        </LocaleContext>
    );
}
