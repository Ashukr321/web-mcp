import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { content, type Doc } from "@/lib/content";
import { localizeUrl, type Locale } from "@/lib/i18n";
import { CodeBlock } from "./code-block";
import { ThemedDiagram } from "./themed-diagram";

function componentsFor(doc: Doc, locale: Locale): Components {
    return {
        a({ href, children }) {
            const url = href && content.resolveLink(doc.file, href);
            if (!url) return <>{children}</>;
            return url.startsWith("/docs/") ? (
                <Link href={localizeUrl(url, locale)}>{children}</Link>
            ) : (
                <a href={url}>{children}</a>
            );
        },
        img({ src, alt }) {
            if (typeof src !== "string") return null;
            return (
                // eslint-disable-next-line @next/next/no-img-element -- size is unknown and the file is served as is
                <img
                    src={content.resolveAsset(doc.file, src)}
                    alt={alt ?? ""}
                    loading="lazy"
                    className="rounded-lg"
                />
            );
        },
        // <picture> with a dark source: GitHub follows the OS theme, this site follows its own toggle
        picture({ node }) {
            const parts =
                node?.children.filter((child) => child.type === "element") ??
                [];
            const img = parts.find(
                (child) => child.tagName === "img",
            )?.properties;
            const dark = parts.find((child) => child.tagName === "source")
                ?.properties.srcSet;
            if (!img || !dark) return null;
            const light = content.resolveAsset(doc.file, String(img.src));
            return (
                <ThemedDiagram
                    light={light}
                    dark={content.resolveAsset(doc.file, String(dark))}
                    alt={String(img.alt ?? "")}
                    width={Number(img.width) || undefined}
                    linksIn={light.includes("mind-map") ? locale : undefined}
                />
            );
        },
        pre({ node, children }) {
            const code = node?.children.find(
                (child) => child.type === "element",
            );
            const classes = code?.properties.className;
            const language = Array.isArray(classes)
                ? classes
                      .map(String)
                      .find((name) => name.startsWith("language-"))
                : undefined;
            return (
                <CodeBlock
                    language={language?.slice("language-".length) ?? "text"}
                >
                    {children}
                </CodeBlock>
            );
        },
        table({ children }) {
            return (
                <div
                    className="overflow-x-auto"
                    tabIndex={0}
                    role="group"
                    aria-label="Table"
                >
                    <table>{children}</table>
                </div>
            );
        },
    };
}

export function Markdown({ doc, locale }: { doc: Doc; locale: Locale }) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeHighlight]}
            components={componentsFor(doc, locale)}
        >
            {doc.body}
        </ReactMarkdown>
    );
}
