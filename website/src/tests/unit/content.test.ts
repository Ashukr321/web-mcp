import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
    content,
    contentRoot,
    IGNORED_IMAGES,
    loadContent,
    resolveRelative,
} from "@/lib/content";
import { locales, localizeUrl, stripLocale, translations } from "@/lib/i18n";

const { docs, categories, images, assets, getDoc } = content;
const read = (file: string) =>
    fs.readFileSync(path.join(contentRoot, file), "utf8");

describe("notes in this repo", () => {
    it("gives every doc a title and a unique, URL-safe slug", () => {
        expect(docs.length).toBe(21);
        expect(new Set(docs.map((d) => d.slug)).size).toBe(docs.length);
        for (const doc of docs) {
            expect(doc.slug).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/);
            expect(doc.title.trim()).not.toBe("");
            expect(doc.title).not.toBe("Concept");
            expect(doc.description.length).toBeLessThanOrEqual(160);
        }
    });

    it("maps a README to its folder and the root README to an overview", () => {
        expect(getDoc("webmcp")?.file).toBe("02_WebMCP/README.md");
        expect(getDoc("mcp-basics/overview")?.file).toBe("README.md");
        expect(getDoc("webmcp/no-such-page")).toBeUndefined();
    });

    it("orders topics the way their README links them", () => {
        expect(
            categories
                .find((c) => c.slug === "trial-and-setup")
                ?.docs.map((d) => d.slug.split("/")[1]),
        ).toEqual([
            undefined,
            "join-the-trial",
            "javascript-tools",
            "form-tools",
            "test-and-debug",
        ]);
    });

    it("shows every repo image on at least one page", () => {
        const shown = new Set(
            docs.flatMap((doc) => [
                ...doc.images,
                ...[
                    ...doc.body.matchAll(
                        /!\[[^\]]*\]\(([^)]+)\)|\bsrc(?:set)?="([^"]+)"/g,
                    ),
                ].map((m) => resolveRelative(doc.file, m[1] ?? m[2])),
            ]),
        );
        expect(
            images.filter(
                (image) => !shown.has(image) && !IGNORED_IMAGES.includes(image),
            ),
        ).toEqual([]);
    });

    it("links only to files that exist", () => {
        const broken = docs.flatMap((doc) =>
            [
                ...doc.body
                    .replace(/```[\s\S]*?```/g, "")
                    .matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)\)/g),
            ]
                .filter(
                    (m) => content.resolveLink(doc.file, m[1]) === undefined,
                )
                .map((m) => `${doc.file}: ${m[1]}`),
        );
        expect(broken).toEqual([]);
    });

    it("never serves files from outside the notes", () => {
        expect(
            assets.filter((f) =>
                /^(website|\.git|\.claude|node_modules)\//.test(f),
            ),
        ).toEqual([]);
    });
});

describe("translations", () => {
    const codeBlocks = (body: string) =>
        [...body.matchAll(/```(\w+)[\s\S]*?```/g)]
            .filter((m) => m[1] !== "text")
            .map((m) => m[0]);
    const targets = (body: string) =>
        [
            ...body
                .replace(/```[\s\S]*?```/g, "")
                .matchAll(/\]\(([^)\s]+)\)|\bsrc(?:set)?="([^"]+)"/g),
        ]
            .map((m) => m[1] ?? m[2])
            .sort();

    it.each(translations)(
        "has every note in %s with the same code, links and images",
        (locale) => {
            expect(
                docs
                    .filter((doc) => !doc.translations[locale])
                    .map((doc) => doc.file),
            ).toEqual([]);
            for (const doc of docs) {
                const { title, body, description } = doc.translations[locale]!;
                expect(title.trim()).not.toBe("");
                expect(description.length).toBeLessThanOrEqual(160);
                expect(codeBlocks(body), doc.file).toEqual(
                    codeBlocks(doc.body),
                );
                expect(targets(body), doc.file).toEqual(targets(doc.body));
            }
        },
    );

    it.each(translations)("builds a complete %s view", (locale) => {
        const view = content.view(locale);
        expect(view.docs.map((doc) => doc.url)).toEqual(
            docs.map((doc) => `/${locale}${doc.url}`),
        );
        expect(
            view.docs.filter((doc) => !doc.translated).map((doc) => doc.file),
        ).toEqual([]);
    });

    it("adds and removes the language prefix", () => {
        for (const locale of locales)
            for (const url of ["/", "/docs/webmcp/security"])
                expect(stripLocale(localizeUrl(url, locale))).toBe(url);
        expect(localizeUrl("/", "hi")).toBe("/hi");
        expect(stripLocale("/history")).toBe("/history");
    });
});

describe("diagrams", () => {
    it("has a light and a dark SVG for every diagram used", () => {
        const used = docs.flatMap((doc) =>
            [
                ...doc.body.matchAll(
                    /diagrams\/svg\/([\w-]+)\.(?:light|dark)\.svg/g,
                ),
            ].map((m) => m[1]),
        );
        expect(new Set(used).size).toBe(6);
        for (const name of used)
            for (const theme of ["light", "dark"])
                expect(images).toContain(`diagrams/svg/${name}.${theme}.svg`);
    });

    it("closes the circle: the last arrow reaches the first step", () => {
        const svg = read("diagrams/svg/agent-loop.light.svg");
        const arrows = [
            ...svg.matchAll(/data-edge-from="s(\d)" data-edge-to="s(\d)"/g),
        ].map((m) => [Number(m[1]), Number(m[2])]);
        expect(arrows).toEqual([
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0],
        ]);
    });

    it.each(["light", "dark"])(
        "links every section in the %s mind map",
        (theme) => {
            const svg = read(`diagrams/svg/mind-map.${theme}.svg`);
            for (const category of categories)
                expect(svg).toContain(`href="/docs/${category.slug}"`);
        },
    );
});

describe("other folder layouts", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "content-"));
    const write = (file: string, text = "") => {
        fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        fs.writeFileSync(path.join(root, file), text);
    };
    write("01_Web/README.md", "# Web\n\nIntro. [gone](missing.md)");
    write("01_Web/diagram.html", "<p>hi</p>");
    write("01_Web/01-xss/concept.md", "# A heading\n\nText");
    write("01_Web/empty.md");
    write("01_Web/input-validation-guide.md", "# Guide");
    write("01_Web/validation.svg", "<svg/>");
    write("01_Web/pictures/flow chart.png");
    const site = loadContent(root);
    afterAll(() => fs.rmSync(root, { recursive: true }));

    it("names, groups and orders docs", () => {
        expect(site.docs.map((d) => d.slug)).toEqual([
            "web",
            "web/empty",
            "web/input-validation-guide",
            "web/xss/concept",
            "web/pictures",
        ]);
        expect(site.getDoc("web/xss/concept")).toMatchObject({
            title: "XSS",
            group: "XSS",
        });
    });

    it("shows the English text where a translation is missing", () => {
        expect(site.view("hi").docs[0]).toMatchObject({
            title: "Web",
            translated: false,
        });
    });

    it("gives an image-only folder its own page and matches images by name", () => {
        expect(site.getDoc("web/pictures")?.images).toEqual([
            "01_Web/pictures/flow chart.png",
        ]);
        expect(site.getDoc("web/input-validation-guide")?.images).toEqual([
            "01_Web/validation.svg",
        ]);
    });

    it("embeds HTML next to a README and drops links to missing notes", () => {
        expect(site.getDoc("web")?.visualizations).toEqual([
            "01_Web/diagram.html",
        ]);
        expect(
            site.resolveLink("01_Web/README.md", "missing.md"),
        ).toBeUndefined();
        expect(site.resolveLink("01_Web/README.md", "empty.md")).toBe(
            "/docs/web/empty",
        );
    });
});
