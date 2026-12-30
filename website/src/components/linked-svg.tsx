"use client";

import { useEffect, useRef } from "react";
import { localizeUrl, type Locale } from "@/lib/i18n";

/** An SVG with working links. They point to the English pages, so other languages rewrite them. */
export function LinkedSvg({
    src,
    alt,
    locale,
    className,
}: {
    src: string;
    alt: string;
    locale: Locale;
    className: string;
}) {
    const ref = useRef<HTMLObjectElement>(null);
    useEffect(() => {
        const object = ref.current;
        if (!object || locale === "en") return;
        const localizeLinks = () =>
            object.contentDocument
                ?.querySelectorAll('a[href^="/docs/"]')
                .forEach((a) =>
                    a.setAttribute(
                        "href",
                        localizeUrl(a.getAttribute("href")!, locale),
                    ),
                );
        localizeLinks(); // it may have loaded before this ran
        object.addEventListener("load", localizeLinks);
        return () => object.removeEventListener("load", localizeLinks);
    }, [locale]);
    return (
        <object
            ref={ref}
            type="image/svg+xml"
            data={src}
            aria-label={alt}
            className={className}
        />
    );
}
