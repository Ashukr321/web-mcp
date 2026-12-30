import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ServiceWorker } from "@/components/service-worker";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { zoomScript } from "@/lib/zoom";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    keywords: [
        "MCP",
        "Model Context Protocol",
        "WebMCP",
        "AI agents",
        "document.modelContext",
        "origin trial",
        "MCP interview questions",
        "MCP server",
    ],
    openGraph: {
        type: "website",
        siteName: site.name,
        title: site.name,
        description: site.description,
        url: "/",
        images: ["/icons/icon-512x512.png"],
    },
    twitter: {
        card: "summary",
        title: site.name,
        description: site.description,
        images: ["/icons/icon-512x512.png"],
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body className="font-sans antialiased">
                {/* Not next/script: it queues inline code until its own files load, which is after first paint. */}
                <script
                    id="theme"
                    dangerouslySetInnerHTML={{ __html: themeScript }}
                />
                <script
                    id="zoom"
                    dangerouslySetInnerHTML={{ __html: zoomScript }}
                />
                {children}
                <ServiceWorker />
            </body>
        </html>
    );
}
