import type { ReactNode } from "react";
import { Shell } from "@/components/shell";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function DocsLayoutView({
    locale,
    children,
}: {
    locale: Locale;
    children: ReactNode;
}) {
    // only what the client needs: the note bodies must not end up in the page data
    const nav = content
        .view(locale)
        .categories.map(({ slug, title, docs }) => ({
            slug,
            title,
            docs: docs.map(({ url, title, group, englishTitle }) => ({
                url,
                title,
                group,
                englishTitle,
            })),
        }));
    return (
        <Shell nav={nav} locale={locale}>
            {children}
        </Shell>
    );
}
