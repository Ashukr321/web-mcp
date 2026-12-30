import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ThemedDiagram } from "@/components/themed-diagram";
import { content } from "@/lib/content";
import { strings, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function HomeView({ locale }: { locale: Locale }) {
    const t = strings[locale];
    const { categories, docs } = content.view(locale);
    // the first category opens with the course overview, so start with its first real page
    const start =
        docs.find((doc) => doc.slug === categories[0].slug) ?? docs[0];
    return (
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG, nothing to optimise */}
            <img
                src="/content/resources/banner.svg"
                alt={t.banner}
                width={1200}
                height={420}
                className="mb-10 h-auto w-full"
            />
            <p className="bg-hover inline-block rounded-full px-3 py-1 text-xs font-medium">
                {t.counts(docs.length, categories.length)}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                {site.name}
            </h1>
            <p className="text-muted mt-4 max-w-2xl text-lg">{t.description}</p>
            <Link
                href={start.url}
                className="bg-text text-bg mt-7 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-85"
            >
                {t.start} <ArrowRight className="size-4" aria-hidden />
            </Link>

            <section
                aria-labelledby="topics"
                className="border-line mt-12 border-t pt-10"
            >
                <h2 id="topics" className="sr-only">
                    {t.allTopics}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <div
                            key={category.slug}
                            className="border-line bg-panel rounded-xl border p-5"
                        >
                            <h3 className="font-semibold">{category.title}</h3>
                            <ul className="mt-3 space-y-2 text-sm">
                                {category.docs.map((doc) => (
                                    <li key={doc.slug}>
                                        <Link
                                            href={doc.url}
                                            className="text-muted hover:text-accent transition-colors"
                                        >
                                            {doc.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section aria-labelledby="map" className="mt-14">
                <h2 id="map" className="text-2xl font-semibold tracking-tight">
                    {t.mindMap}
                </h2>
                <p className="text-muted mt-2">{t.mindMapHint}</p>
                <ThemedDiagram
                    linksIn={locale}
                    light="/content/diagrams/svg/mind-map.light.svg"
                    dark="/content/diagrams/svg/mind-map.dark.svg"
                    alt={t.mindMap}
                />
            </section>
        </div>
    );
}
