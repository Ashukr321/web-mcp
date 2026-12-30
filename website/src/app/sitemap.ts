import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { localeInfo, locales, localizeUrl, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const absolute = (url: string) => new URL(url, site.url).href;

/** One entry per language a page really exists in, each listing the others. */
function entries(url: string, available: readonly Locale[]) {
    const languages = Object.fromEntries(
        available.map((locale) => [
            localeInfo[locale].lang,
            absolute(localizeUrl(url, locale)),
        ]),
    );
    return available.map((locale) => ({
        url: absolute(localizeUrl(url, locale)),
        alternates: { languages },
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...entries("/", locales),
        ...content.docs.flatMap((doc) =>
            entries(
                doc.url,
                locales.filter(
                    (locale) => locale === "en" || doc.translations[locale],
                ),
            ),
        ),
    ];
}
