"use client";

import { Check, Copy } from "lucide-react";
import { useStrings } from "./locale-context";
import { useRef, useState, type ReactNode } from "react";

const NAMES: Record<string, string> = {
    ts: "TypeScript",
    tsx: "TSX",
    js: "JavaScript",
    json: "JSON",
    bash: "Terminal",
    html: "HTML",
    css: "CSS",
    text: "Text",
};

export function CodeBlock({
    language,
    children,
}: {
    language: string;
    children: ReactNode;
}) {
    const t = useStrings();
    const pre = useRef<HTMLPreElement>(null);
    const [status, setStatus] = useState<"copy" | "copied" | "copyFailed">(
        "copy",
    );

    async function copy() {
        try {
            await navigator.clipboard.writeText(
                pre.current?.textContent?.trimEnd() ?? "",
            );
            setStatus("copied");
        } catch {
            setStatus("copyFailed");
        }
        setTimeout(() => setStatus("copy"), 2000);
    }

    return (
        <div className="code-block border-line bg-panel my-5 overflow-hidden rounded-xl border">
            <div className="border-line text-muted flex items-center justify-between border-b pr-1.5 pl-4 text-xs">
                <span>{NAMES[language] ?? language}</span>
                <button
                    type="button"
                    onClick={copy}
                    className="hover:bg-hover hover:text-text my-1 flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors"
                >
                    {status === "copied" ? (
                        <Check className="size-3.5" aria-hidden />
                    ) : (
                        <Copy className="size-3.5" aria-hidden />
                    )}
                    <span aria-live="polite">{t[status]}</span>
                </button>
            </div>
            <pre ref={pre} tabIndex={0}>
                {children}
            </pre>
        </div>
    );
}
