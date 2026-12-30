"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStrings } from "./locale-context";
import type { NavCategory } from "./shell";

function SidebarCategory({
    category,
    onNavigate,
}: {
    category: NavCategory;
    onNavigate: () => void;
}) {
    const pathname = usePathname();
    const isActive = category.docs.some((doc) => doc.url === pathname);
    const [toggled, setToggled] = useState<boolean>();
    const open = toggled ?? isActive;
    const listId = `nav-${category.slug}`;

    return (
        <li className="border-line border-b">
            <button
                type="button"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setToggled(!open)}
                className="hover:bg-hover flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:-outline-offset-2"
            >
                {category.title}
                <ChevronRight
                    className={`text-muted size-4 shrink-0 transition-transform duration-300 ${open ? "rotate-90" : ""}`}
                    aria-hidden
                />
            </button>
            <div
                id={listId}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
                <ul className="min-h-0 overflow-hidden">
                    {category.docs.map((doc, i) => (
                        <li key={doc.url} className="px-3 last:pb-3">
                            {doc.group &&
                                doc.group !== category.docs[i - 1]?.group && (
                                    <p className="text-muted px-3 pt-3 pb-1 text-xs font-semibold tracking-wide [font-variant-caps:all-small-caps]">
                                        {doc.group}
                                    </p>
                                )}
                            <Link
                                href={doc.url}
                                onClick={onNavigate}
                                aria-current={
                                    doc.url === pathname ? "page" : undefined
                                }
                                className={`block rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:-outline-offset-2 ${
                                    doc.url === pathname
                                        ? "bg-hover text-accent font-medium"
                                        : "text-muted hover:bg-hover hover:text-text"
                                }`}
                            >
                                {doc.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
}

export function Sidebar({
    nav,
    onNavigate,
}: {
    nav: NavCategory[];
    onNavigate: () => void;
}) {
    const t = useStrings();
    return (
        <nav aria-label={t.topics} className="min-h-0 flex-1 overflow-y-auto">
            <ul>
                {nav.map((category) => (
                    <SidebarCategory
                        key={category.slug}
                        category={category}
                        onNavigate={onNavigate}
                    />
                ))}
            </ul>
        </nav>
    );
}
