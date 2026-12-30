"use client";

import { Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
    localeInfo,
    locales,
    localizeUrl,
    stripLocale,
    type Locale,
} from "@/lib/i18n";
import { useStrings } from "./locale-context";

/** Opens the same page in another language. On small screens only the icon shows. */
export function LanguageSwitcher({ locale }: { locale: Locale }) {
    const router = useRouter();
    const pathname = usePathname();
    const t = useStrings();
    return (
        <div className="border-line text-muted focus-within:outline-accent hover:bg-hover hover:text-text relative flex h-9 w-9 shrink-0 items-center rounded-lg border transition-colors focus-within:outline-2 focus-within:outline-offset-2 sm:w-auto">
            <Languages
                className="pointer-events-none absolute left-2.5 size-4"
                aria-hidden
            />
            <select
                aria-label={t.language}
                title={t.language}
                value={locale}
                onChange={(event) =>
                    router.push(
                        localizeUrl(
                            stripLocale(pathname),
                            event.target.value as Locale,
                        ),
                    )
                }
                className="h-full w-full cursor-pointer appearance-none bg-transparent pl-9 text-sm outline-none max-sm:text-transparent sm:pr-3"
            >
                {locales.map((value) => (
                    <option
                        key={value}
                        value={value}
                        lang={localeInfo[value].lang}
                        className="bg-bg text-text"
                    >
                        {localeInfo[value].name}
                    </option>
                ))}
            </select>
        </div>
    );
}
