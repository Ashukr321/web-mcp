import type { Metadata } from "next";
import {
    languageUrls,
    localizeUrl,
    strings,
    type Translation,
} from "@/lib/i18n";
import { site } from "@/lib/site";
import { HomeView } from "@/views/home";

// the layout only builds the known languages, so the casts below are safe
interface Props {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const locale = (await params).locale as Translation;
    const { description } = strings[locale];
    const url = localizeUrl("/", locale);
    return {
        description,
        alternates: { canonical: url, languages: languageUrls("/") },
        openGraph: {
            type: "website",
            siteName: site.name,
            title: site.name,
            description,
            url,
            images: ["/icons/icon-512x512.png"],
        },
    };
}

export default async function LocaleHome({ params }: Props) {
    return <HomeView locale={(await params).locale as Translation} />;
}
