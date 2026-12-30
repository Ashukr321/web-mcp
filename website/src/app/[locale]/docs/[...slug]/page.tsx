import type { Translation } from "@/lib/i18n";
import { docMetadata, docParams, DocView } from "@/views/doc";

// the layout only builds the known languages, so the casts below are safe
interface Props {
    params: Promise<{ locale: string; slug: string[] }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => docParams;

export async function generateMetadata({ params }: Props) {
    const { locale, slug } = await params;
    return docMetadata(slug, locale as Translation);
}

export default async function LocaleDocPage({ params }: Props) {
    const { locale, slug } = await params;
    return <DocView slug={slug} locale={locale as Translation} />;
}
