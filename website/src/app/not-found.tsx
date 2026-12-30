import Link from "next/link";

export default function NotFound() {
    return (
        <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">
                Page not found
            </h1>
            <p className="text-muted">
                This topic may have been renamed or moved.
            </p>
            <Link
                href="/"
                className="bg-text text-bg mx-auto rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-85"
            >
                See all topics
            </Link>
        </main>
    );
}
