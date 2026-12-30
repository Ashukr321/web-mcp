"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useStrings } from "./locale-context";
import type { NavCategory } from "./shell";

/** Every typed word must appear. cmdk's default fuzzy match returns unrelated pages. */
function matchAllWords(
    value: string,
    search: string,
    keywords: string[] = [],
): number {
    const text = [value, ...keywords].join(" ").toLowerCase();
    return search
        .toLowerCase()
        .split(/\s+/)
        .every((word) => text.includes(word))
        ? 1
        : 0;
}

interface Props {
    nav: NavCategory[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function SearchPalette({ nav, open, onOpenChange }: Props) {
    const t = useStrings();
    const router = useRouter();
    return (
        <Command.Dialog
            open={open}
            onOpenChange={onOpenChange}
            label={t.searchLabel}
            filter={matchAllWords}
            overlayClassName="fixed inset-0 z-50 bg-black/60"
            contentClassName="fixed left-1/2 top-[12vh] z-50 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
        >
            <Command.Input
                placeholder={t.search}
                className="border-line placeholder:text-muted w-full border-b bg-transparent px-4 py-3.5 text-base outline-none"
            />
            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty className="text-muted px-3 py-8 text-center text-sm">
                    {t.noResults}
                </Command.Empty>
                {nav.map((category) => (
                    <Command.Group
                        key={category.slug}
                        heading={category.title}
                        className="[&_[cmdk-group-heading]]:text-muted [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium"
                    >
                        {category.docs.map((doc) => (
                            <Command.Item
                                key={doc.url}
                                value={doc.url}
                                keywords={[
                                    doc.title,
                                    doc.englishTitle,
                                    category.title,
                                    doc.group ?? "",
                                ]}
                                onSelect={() => {
                                    onOpenChange(false);
                                    router.push(doc.url);
                                }}
                                className="data-[selected=true]:bg-hover flex cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2 text-sm"
                            >
                                <span>{doc.title}</span>
                                <span className="text-muted text-xs">
                                    {doc.group ?? category.title}
                                </span>
                            </Command.Item>
                        ))}
                    </Command.Group>
                ))}
            </Command.List>
        </Command.Dialog>
    );
}
