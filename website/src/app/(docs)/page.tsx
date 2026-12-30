import type { Metadata } from "next";
import { languageUrls } from "@/lib/i18n";
import { HomeView } from "@/views/home";

export const metadata: Metadata = {
    alternates: { canonical: "/", languages: languageUrls("/") },
};

export default function Home() {
    return <HomeView locale="en" />;
}
