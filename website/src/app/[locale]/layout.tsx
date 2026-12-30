import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isTranslation, translations } from "@/lib/i18n";
import { DocsLayoutView } from "@/views/docs-layout";

interface Props {
    params: Promise<{ locale: string }>;
    children: ReactNode;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
    translations.map((locale) => ({ locale }));

export default async function LocaleLayout({ params, children }: Props) {
    const { locale } = await params;
    if (!isTranslation(locale)) notFound();
    return <DocsLayoutView locale={locale}>{children}</DocsLayoutView>;
}
