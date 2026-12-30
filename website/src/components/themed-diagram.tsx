import type { Locale } from "@/lib/i18n";
import { LinkedSvg } from "./linked-svg";

interface Props {
    light: string;
    dark: string;
    alt: string;
    /** Set when the SVG contains links, so they work and stay in this language. */
    linksIn?: Locale;
    /** Fixed width in pixels, for a diagram that should not fill the page. */
    width?: number;
}

/** Shows the SVG that matches the active theme. Scrolls sideways on small screens so labels stay readable. */
export function ThemedDiagram({ light, dark, alt, linksIn, width }: Props) {
    const variants = [
        { src: light, visibility: "block dark:hidden" },
        { src: dark, visibility: "hidden dark:block" },
    ];
    return (
        <span
            className={`not-prose border-line my-6 block overflow-x-auto rounded-xl border ${width ? "mx-auto w-fit max-w-full" : ""}`}
            tabIndex={0}
            role="group"
            aria-label={alt}
        >
            {variants.map(({ src, visibility }) =>
                linksIn ? (
                    <LinkedSvg
                        key={src}
                        src={src}
                        alt={alt}
                        locale={linksIn}
                        className={`${visibility} aspect-[890/392] w-full min-w-[720px]`}
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- SVG, nothing to optimise
                    <img
                        key={src}
                        src={src}
                        alt={alt}
                        loading="lazy"
                        style={{ width }}
                        className={`${visibility} mx-auto max-w-none ${width ? "" : "w-full min-w-[880px]"}`}
                    />
                ),
            )}
        </span>
    );
}
