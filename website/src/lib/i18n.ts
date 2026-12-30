/** English has no URL prefix. The others live under /hi and /hinglish. */
export const locales = ["en", "hi", "hinglish"] as const;
export type Locale = (typeof locales)[number];
export type Translation = Exclude<Locale, "en">;
export const translations: Translation[] = ["hi", "hinglish"];

export const isTranslation = (value: string): value is Translation =>
    (translations as string[]).includes(value);

/** `lang` is the BCP 47 tag used for screen readers and search engines. */
export const localeInfo: Record<Locale, { name: string; lang: string }> = {
    en: { name: "English", lang: "en" },
    hi: { name: "हिन्दी", lang: "hi" },
    hinglish: { name: "Hinglish", lang: "hi-Latn" },
};

export function localizeUrl(url: string, locale: Locale): string {
    if (locale === "en") return url;
    return url === "/" ? `/${locale}` : `/${locale}${url}`;
}

/** The same page without its language prefix. */
export function stripLocale(pathname: string): string {
    const [, first, ...rest] = pathname.split("/");
    return isTranslation(first ?? "") ? `/${rest.join("/")}` : pathname;
}

/** hreflang map for one English URL: every available language, plus the default. */
export const languageUrls = (
    url: string,
    isAvailable: (locale: Locale) => boolean = () => true,
): Record<string, string> => ({
    ...Object.fromEntries(
        locales
            .filter(isAvailable)
            .map((locale) => [
                localeInfo[locale].lang,
                localizeUrl(url, locale),
            ]),
    ),
    "x-default": url,
});

const en = {
    description:
        "Simple notes on MCP and WebMCP: how they work, why the web needs them, how to use the Chrome trial, key terms and interview questions.",
    counts: (topics: number, categories: number) =>
        `${topics} topics · ${categories} categories`,
    start: "Start reading",
    allTopics: "All topics",
    banner: "Animated banner: an AI app uses tools through an MCP server, and a browser agent uses tools in a web page",
    mindMap: "Mind map",
    mindMapHint: "Select a section to open it.",
    previous: "Previous",
    next: "Next",
    stillWriting: "This topic is still being written.",
    notTranslated: "",
    fullScreen: "Open full screen",
    search: "Search topics…",
    searchLabel: "Search topics",
    noResults: "No topics found.",
    topics: "Topics",
    breadcrumb: "Breadcrumb",
    skip: "Skip to content",
    toggleSidebar: "Toggle sidebar",
    closeSidebar: "Close sidebar",
    toggleTheme: "Toggle theme",
    language: "Language",
    pageZoom: "Page zoom",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    resetZoom: "Reset zoom",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
};

export const strings: Record<Locale, typeof en> = {
    en,
    hi: {
        description:
            "MCP और WebMCP के आसान नोट्स: ये कैसे काम करते हैं, web को इनकी ज़रूरत क्यों है, Chrome trial कैसे इस्तेमाल करें, ज़रूरी शब्द और interview के सवाल।",
        counts: (topics, categories) => `${topics} टॉपिक · ${categories} कैटेगरी`,
        start: "पढ़ना शुरू करें",
        allTopics: "सभी टॉपिक",
        banner: "Animated banner: AI app एक MCP server के ज़रिए tools इस्तेमाल करता है, और browser का agent web page के tools इस्तेमाल करता है",
        mindMap: "माइंड मैप",
        mindMapHint: "कोई सेक्शन खोलने के लिए उसे चुनें।",
        previous: "पिछला",
        next: "अगला",
        stillWriting: "यह टॉपिक अभी लिखा जा रहा है।",
        notTranslated: "यह पेज अभी सिर्फ़ अंग्रेज़ी में उपलब्ध है।",
        fullScreen: "पूरी स्क्रीन पर खोलें",
        search: "टॉपिक खोजें…",
        searchLabel: "टॉपिक खोजें",
        noResults: "कोई टॉपिक नहीं मिला।",
        topics: "टॉपिक",
        breadcrumb: "आप यहाँ हैं",
        skip: "सीधे कंटेंट पर जाएँ",
        toggleSidebar: "साइडबार खोलें या बंद करें",
        closeSidebar: "साइडबार बंद करें",
        toggleTheme: "थीम बदलें",
        language: "भाषा",
        pageZoom: "पेज ज़ूम",
        zoomOut: "ज़ूम घटाएँ",
        zoomIn: "ज़ूम बढ़ाएँ",
        resetZoom: "ज़ूम रीसेट करें",
        copy: "कॉपी करें",
        copied: "कॉपी हो गया",
        copyFailed: "कॉपी नहीं हुआ",
    },
    hinglish: {
        description:
            "MCP aur WebMCP ke aasaan notes: yeh kaise kaam karte hain, web ko inki zaroorat kyun hai, Chrome trial kaise use karein, key terms aur interview questions.",
        counts: (topics, categories) =>
            `${topics} topics · ${categories} categories`,
        start: "Padhna shuru karein",
        allTopics: "Saare topics",
        banner: "Animated banner: AI app ek MCP server ke zariye tools use karta hai, aur browser ka agent web page ke tools use karta hai",
        mindMap: "Mind map",
        mindMapHint: "Kisi section ko kholne ke liye use select karein.",
        previous: "Pichhla",
        next: "Agla",
        stillWriting: "Yeh topic abhi likha ja raha hai.",
        notTranslated: "Yeh page abhi sirf English mein available hai.",
        fullScreen: "Full screen mein kholein",
        search: "Topics search karein…",
        searchLabel: "Topics search karein",
        noResults: "Koi topic nahi mila.",
        topics: "Topics",
        breadcrumb: "Aap yahan hain",
        skip: "Seedhe content par jaayein",
        toggleSidebar: "Sidebar kholein ya band karein",
        closeSidebar: "Sidebar band karein",
        toggleTheme: "Theme badlein",
        language: "Language",
        pageZoom: "Page zoom",
        zoomOut: "Zoom kam karein",
        zoomIn: "Zoom badhayein",
        resetZoom: "Zoom reset karein",
        copy: "Copy karein",
        copied: "Copy ho gaya",
        copyFailed: "Copy nahi hua",
    },
};
