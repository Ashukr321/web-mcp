import fs from "node:fs";
import path from "node:path";
import { content, contentRoot } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

const TYPES: Record<string, string> = {
    svg: "image/svg+xml",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    html: "text/html; charset=utf-8",
};

export function generateStaticParams() {
    return content.assets.map((file) => ({ path: file.split("/") }));
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ path: string[] }> },
) {
    const file = (await params).path.map(decodeURIComponent).join("/");
    if (!content.assets.includes(file))
        return new Response("Not found", { status: 404 });
    const type = TYPES[file.split(".").pop()!.toLowerCase()];
    const body = fs.readFileSync(
        path.join(/*turbopackIgnore: true*/ contentRoot, file),
    );
    return new Response(new Uint8Array(body), {
        headers: { "Content-Type": type },
    });
}
