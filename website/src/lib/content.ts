import fs from "node:fs";
import path from "node:path";
import {
    localizeUrl,
    translations,
    type Locale,
    type Translation,
} from "./i18n";
import { site } from "./site";

export interface Doc {
    slug: string;
    url: string;
    title: string;
    description: string;
    body: string;
    /** Repo-relative path of the .md file, or of the folder for an image-only page. */
    file: string;
    category: string;
    group?: string;
    /** Repo-relative images shown after the body because no markdown links them here. */
    images: string[];
    /** Repo-relative HTML files embedded on the page. */
    visualizations: string[];
    /** Text from `name.hi.md` and `name.hinglish.md`, where they exist. */
    translations: Partial<
        Record<Translation, Pick<Doc, "title" | "description" | "body">>
    >;
}

export interface Category {
    slug: string;
    title: string;
    docs: Doc[];
}

const IMAGE = /\.(svg|png|jpe?g|webp|gif)$/i;
const ASSET = /\.(svg|png|jpe?g|webp|gif|html)$/i;
const CATEGORY = /^\d+_/;
const ACRONYMS = new Set([
    "api",
    "xss",
    "csrf",
    "cors",
    "html",
    "css",
    "js",
    "ts",
    "json",
    "npm",
    "oop",
    "ai",
    "mcp",
]);

const SKIPPED_DIRS = new Set([
    "website",
    "node_modules",
    ".git",
    ".claude",
    ".idea",
]);

/** Repo-relative images that belong to no page. Ask before adding one. */
export const IGNORED_IMAGES: string[] = [];

const TRANSLATED = new RegExp(`\\.(${translations.join("|")})\\.md$`);

const join = path.posix.join;

function listFiles(root: string, dir = ""): string[] {
    return fs
        .readdirSync(path.join(/*turbopackIgnore: true*/ root, dir), {
            withFileTypes: true,
        })
        .sort((a, b) => a.name.localeCompare(b.name))
        .flatMap((entry) => {
            if (entry.isDirectory())
                return SKIPPED_DIRS.has(entry.name)
                    ? []
                    : listFiles(root, join(dir, entry.name));
            return entry.isFile() ? [join(dir, entry.name)] : [];
        });
}

const stripPrefix = (name: string) => name.replace(/^\d+[_-]/, "");
const slugify = (name: string) =>
    stripPrefix(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
const wordsOf = (name: string) =>
    name
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
const baseName = (file: string) =>
    path.posix.basename(file, path.posix.extname(file));
const isReadme = (file: string) => baseName(file).toLowerCase() === "readme";

function titleFromName(name: string): string {
    const small = new Set(["and", "or", "to", "vs", "in", "of", "for"]);
    return stripPrefix(name)
        .split(/[-_\s]+/)
        .filter(Boolean)
        .map((word, i) => {
            const lower = word.toLowerCase();
            if (ACRONYMS.has(lower)) return lower.toUpperCase();
            return i > 0 && small.has(lower)
                ? lower
                : word[0].toUpperCase() + word.slice(1);
        })
        .join(" ");
}

function plainText(markdown: string): string {
    return markdown
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function describe(body: string, fallback: string): string {
    const paragraph = body
        .replace(/```[\s\S]*?```/g, "")
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter((block) => block && !/^([#|<>!-]|\*\s|\d+\.)/.test(block))
        .map(plainText)
        .find(Boolean);
    if (!paragraph) return fallback;
    return paragraph.length <= 160
        ? paragraph
        : `${paragraph.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

/** Repo-relative target of a relative link, or undefined for external URLs and #anchors. */
export function resolveRelative(
    fromFile: string,
    href: string,
): string | undefined {
    if (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return undefined;
    const clean = href.split(/[?#]/)[0];
    let decoded = clean;
    try {
        decoded = decodeURIComponent(clean);
    } catch {
        // a stray % in a file name: use the text as written
    }
    return join(path.posix.dirname(fromFile), decoded).replace(/\/$/, "");
}

const contentUrl = (file: string) =>
    `/content/${file.split("/").map(encodeURIComponent).join("/")}`;

function linkedImages(doc: Doc): string[] {
    const markdown = [...doc.body.matchAll(/!\[[^\]]*\]\(\s*<?([^)>\s]+)/g)];
    const html = [
        ...doc.body.matchAll(
            /<(?:img|source)\b[^>]*?\bsrc(?:set)?=["']([^"']+)["']/gi,
        ),
    ];
    return [...markdown, ...html].flatMap(
        (m) => resolveRelative(doc.file, m[1]) ?? [],
    );
}

export function loadContent(root: string) {
    const files = listFiles(root);
    const known = new Set(files);
    const folders = new Set(
        files.flatMap((f) =>
            f
                .split("/")
                .slice(0, -1)
                .map((_, i, all) => all.slice(0, i + 1).join("/")),
        ),
    );

    /** `fixedTitle` wins over the H1. Without it a short H1 is the title, else the file name. */
    function readNote(file: string, fixedTitle?: string) {
        const raw = fs
            .readFileSync(
                path.join(/*turbopackIgnore: true*/ root, file),
                "utf8",
            )
            .replace(/^\uFEFF/, "");
        const heading = raw.match(/^# +(.+)$/m);
        // only the H1 that opens the document counts, not a "# comment" inside a code block
        const headingText =
            heading && !raw.slice(0, heading.index).includes("```")
                ? plainText(heading[1])
                : "";
        const useHeading = headingText !== "" && headingText.length <= 60;
        const title =
            fixedTitle ??
            (useHeading
                ? headingText
                : titleFromName(baseName(file).replace(/\.\w+$/, "")));
        const body = (useHeading ? raw.replace(heading![0], "") : raw).trim();
        return {
            title,
            body,
            description: describe(
                body,
                `${title}: ${site.description}`.slice(0, 160),
            ),
        };
    }

    function readDoc(file: string, category: string): Doc {
        const isRoot = !file.includes("/");
        const parts = file.split("/");
        const folder = parts.at(-2) ?? "";
        const named =
            isReadme(file) || baseName(file).toLowerCase() === "concept";
        const note = readNote(
            file,
            isRoot ? "Overview" : named ? titleFromName(folder) : undefined,
        );
        const slugParts = isRoot
            ? [slugify(category), "overview"]
            : (isReadme(file)
                  ? parts.slice(0, -1)
                  : [...parts.slice(0, -1), baseName(file)]
              ).map(slugify);
        const slug = slugParts.join("/");
        return {
            slug,
            url: `/docs/${slug}`,
            ...note,
            file,
            category: titleFromName(category),
            group: parts.length > 2 ? titleFromName(folder) : undefined,
            images: [],
            visualizations:
                isReadme(file) && !isRoot
                    ? files.filter(
                          (f) =>
                              f.endsWith(".html") &&
                              path.posix.dirname(f) ===
                                  path.posix.dirname(file),
                      )
                    : [],
            translations: Object.fromEntries(
                translations.flatMap((locale) => {
                    const translated = file.replace(/\.md$/, `.${locale}.md`);
                    return known.has(translated)
                        ? [[locale, readNote(translated)]]
                        : [];
                }),
            ),
        };
    }

    /** README first, then files in the order the README links them, then sub-folders. */
    function docsIn(dir: string, category: string): Doc[] {
        const inside = files.filter((f) => path.posix.dirname(f) === dir);
        const readme = inside.find((f) => /\/readme\.md$/i.test(f));
        const links = readme ? readNote(readme).body : "";
        const position = (file: string) => {
            if (file === readme) return -1;
            const at = links.indexOf(`](${path.posix.basename(file)})`);
            return at < 0 ? links.length : at;
        };
        const notes = inside
            .filter((f) => f.endsWith(".md") && !TRANSLATED.test(f))
            .sort((a, b) => position(a) - position(b));
        const subFolders = [...folders]
            .filter((f) => path.posix.dirname(f) === dir)
            .sort();
        const own = notes.map((f) => readDoc(f, category));
        if (own.length === 0 && inside.some((f) => IMAGE.test(f))) {
            const slug = dir.split("/").map(slugify).join("/");
            const name = titleFromName(path.posix.basename(dir));
            own.push({
                slug,
                url: `/docs/${slug}`,
                title: name,
                description: `Diagrams for ${name}.`,
                body: "",
                file: dir,
                category: titleFromName(category),
                group: dir.includes("/") ? name : undefined,
                images: [],
                visualizations: [],
                translations: {},
            });
        }
        return [...own, ...subFolders.flatMap((f) => docsIn(f, category))];
    }

    const categories: Category[] = [...folders]
        .filter((f) => !f.includes("/") && CATEGORY.test(f))
        .sort()
        .map((dir) => ({
            slug: slugify(dir),
            title: titleFromName(dir),
            docs: docsIn(dir, dir),
        }));

    if (categories[0] && known.has("README.md")) {
        const firstDir = [...folders]
            .filter((f) => CATEGORY.test(f) && !f.includes("/"))
            .sort()[0];
        categories[0].docs.unshift(readDoc("README.md", firstDir));
    }

    const docs = categories.flatMap((c) => c.docs);
    const folderOf = (doc: Doc) =>
        known.has(doc.file) ? path.posix.dirname(doc.file) : doc.file;

    // Place every image: where it is linked, on docs with a matching name, else on the nearest doc.
    const linked = new Map(
        docs.map((doc) => [doc, new Set(linkedImages(doc))]),
    );
    for (const image of files.filter(
        (f) => IMAGE.test(f) && !IGNORED_IMAGES.includes(f),
    )) {
        let placed = docs.some((doc) => linked.get(doc)!.has(image));
        const imageWords = wordsOf(baseName(image));
        for (const doc of docs) {
            const docWords = new Set(wordsOf(baseName(doc.file)));
            if (
                imageWords.every((w) => docWords.has(w)) &&
                !linked.get(doc)!.has(image)
            ) {
                doc.images.push(image);
                placed = true;
            }
        }
        for (
            let dir = path.posix.dirname(image);
            !placed;
            dir = path.posix.dirname(dir)
        ) {
            const near = docs.filter((doc) => folderOf(doc) === dir);
            const target = near.find((doc) => isReadme(doc.file)) ?? near[0];
            if (target) {
                target.images.push(image);
                placed = true;
            }
            if (dir === ".") break;
        }
    }

    const byFile = new Map(docs.map((doc) => [doc.file, doc]));
    const readmeOf = (dir: string) =>
        docs.find(
            (doc) => isReadme(doc.file) && path.posix.dirname(doc.file) === dir,
        );

    /** The notes in one language. A note without a translation keeps its English text. */
    function view(locale: Locale) {
        const localized = categories.map((category) => {
            const note = (doc: Doc) =>
                locale === "en" ? undefined : doc.translations[locale];
            const readme = category.docs.find(
                (doc) => doc.slug === category.slug,
            );
            const title = (readme && note(readme)?.title) ?? category.title;
            return {
                ...category,
                title,
                docs: category.docs.map((doc) => ({
                    ...doc,
                    ...note(doc),
                    url: localizeUrl(doc.url, locale),
                    category: title,
                    englishTitle: doc.title,
                    translated: locale === "en" || note(doc) !== undefined,
                })),
            };
        });
        return {
            categories: localized,
            docs: localized.flatMap((c) => c.docs),
        };
    }

    return {
        categories,
        docs,
        view,
        images: files.filter((f) => IMAGE.test(f)),
        assets: files.filter((f) => ASSET.test(f)),
        getDoc: (slug: string) => docs.find((doc) => doc.slug === slug),
        /** URL for a link inside a doc. Undefined means the target does not exist: render plain text. */
        resolveLink(fromFile: string, href: string): string | undefined {
            const target = resolveRelative(fromFile, href);
            if (target === undefined) return href;
            const hash = href.includes("#")
                ? href.slice(href.indexOf("#"))
                : "";
            const doc = byFile.get(target) ?? readmeOf(target);
            if (doc) return doc.url + hash;
            if (IMAGE.test(target) && known.has(target))
                return contentUrl(target);
            // source files and folders have no page here, so point to the repository
            const stat = target.startsWith("..")
                ? undefined
                : fs.statSync(
                      path.join(/*turbopackIgnore: true*/ root, target),
                      { throwIfNoEntry: false },
                  );
            return (
                stat &&
                `${site.repo}/${stat.isDirectory() ? "tree" : "blob"}/main/${encodeURI(target)}`
            );
        },
        resolveAsset(fromFile: string, src: string): string {
            const target = resolveRelative(fromFile, src);
            return target === undefined ? src : contentUrl(target);
        },
    };
}

export { contentUrl };

export const contentRoot =
    process.env.CONTENT_DIR ??
    path.join(/*turbopackIgnore: true*/ process.cwd(), "..");

export const content = loadContent(contentRoot);
