import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { content, contentUrl } from "@/lib/content";
import { languageUrls, localizeUrl, strings, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export const docParams = content.docs.map((doc) => ({
    slug: doc.slug.split("/"),
}));

function findDoc(slug: string[], locale: Locale) {
    const { docs } = content.view(locale);
    return { docs, doc: docs.find((doc) => doc.slug === slug.join("/")) };
}

export function docMetadata(slug: string[], locale: Locale): Metadata {
    const { doc } = findDoc(slug, locale);
    if (!doc) return {};
    const title =
        doc.title === doc.category
            ? doc.title
            : `${doc.title} — ${doc.category}`;
    const { description, url } = doc;
    const englishUrl = `/docs/${doc.slug}`;
    const available = content.getDoc(doc.slug)!.translations;
    return {
        title,
        description,
        // an untranslated page repeats the English text, so search engines should index the English one
        alternates: {
            canonical: doc.translated ? url : englishUrl,
            languages: languageUrls(
                englishUrl,
                (l) => l === "en" || l in available,
            ),
        },
        openGraph: {
            type: "article",
            siteName: site.name,
            title,
            description,
            url,
            images: ["/icons/icon-512x512.png"],
        },
    };
}

export function DocView({ slug, locale }: { slug: string[]; locale: Locale }) {
    const { docs, doc } = findDoc(slug, locale);
    if (!doc) notFound();
    const t = strings[locale];
    const index = docs.indexOf(doc);
    const previous = docs[index - 1];
    const next = docs[index + 1];
    const trail = [doc.category, doc.group, doc.title].filter(
        (part, i, all) => part && part !== all[i - 1],
    );

    return (
        <article className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
            <nav aria-label={t.breadcrumb}>
                <ol className="text-muted flex flex-wrap items-center gap-1.5 text-sm">
                    <li>
                        <Link
                            href={localizeUrl("/", locale)}
                            className="hover:text-text"
                        >
                            {site.name}
                        </Link>
                    </li>
                    {trail.map((part, i) => (
                        <li
                            key={part}
                            className="flex items-center gap-1.5"
                            aria-current={
                                i === trail.length - 1 ? "page" : undefined
                            }
                        >
                            <ChevronRight className="size-3.5" aria-hidden />
                            <span
                                className={
                                    i === trail.length - 1
                                        ? "text-text"
                                        : undefined
                                }
                            >
                                {part}
                            </span>
                        </li>
                    ))}
                </ol>
            </nav>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                {doc.title}
            </h1>

            {!doc.translated && (
                <p className="border-line bg-panel text-muted mt-5 rounded-lg border px-4 py-3 text-sm">
                    {t.notTranslated}
                </p>
            )}

            <div
                className="prose mt-6 max-w-none"
                lang={doc.translated ? undefined : "en"}
            >
                {doc.body ? (
                    <Markdown doc={doc} locale={locale} />
                ) : (
                    doc.images.length === 0 && <p>{t.stillWriting}</p>
                )}
            </div>

            {doc.images.map((image) => (
                <figure key={image} className="mt-8">
                    {/* eslint-disable-next-line @next/next/no-img-element -- size is unknown and the file is served as is */}
                    <img
                        src={contentUrl(image)}
                        alt={image
                            .split("/")
                            .pop()!
                            .replace(/\.\w+$/, "")
                            .replace(/[-_]/g, " ")}
                        loading="lazy"
                        className="border-line rounded-lg border"
                    />
                    <figcaption className="text-muted mt-2 text-sm">
                        {image
                            .split("/")
                            .pop()!
                            .replace(/\.\w+$/, "")
                            .replace(/[-_]/g, " ")}
                    </figcaption>
                </figure>
            ))}

            {doc.visualizations.map((file) => (
                <section key={file} className="mt-8">
                    <iframe
                        src={contentUrl(file)}
                        title={`${doc.title} visualization`}
                        sandbox="allow-scripts"
                        className="border-line h-[70vh] w-full rounded-lg border"
                    />
                    <a
                        href={contentUrl(file)}
                        target="_blank"
                        rel="noopener"
                        className="text-accent mt-2 inline-block text-sm hover:underline"
                    >
                        {t.fullScreen}
                    </a>
                </section>
            ))}

            <nav
                aria-label={`${t.previous} / ${t.next}`}
                className="border-line mt-12 grid gap-4 border-t pt-6 sm:grid-cols-2"
            >
                {previous && (
                    <Link
                        href={previous.url}
                        className="border-line hover:bg-hover rounded-xl border p-4 transition-colors"
                    >
                        <span className="text-muted flex items-center gap-1.5 text-sm">
                            <ArrowLeft className="size-4" aria-hidden />{" "}
                            {t.previous}
                        </span>
                        <span className="mt-1 block font-medium">
                            {previous.title}
                        </span>
                    </Link>
                )}
                {next && (
                    <Link
                        href={next.url}
                        className="border-line hover:bg-hover rounded-xl border p-4 text-right transition-colors sm:col-start-2"
                    >
                        <span className="text-muted flex items-center justify-end gap-1.5 text-sm">
                            {t.next}{" "}
                            <ArrowRight className="size-4" aria-hidden />
                        </span>
                        <span className="mt-1 block font-medium">
                            {next.title}
                        </span>
                    </Link>
                )}
            </nav>
        </article>
    );
}
