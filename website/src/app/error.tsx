"use client";

export default function ErrorPage({
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">
                This page did not load
            </h1>
            <p className="text-muted">
                Try again. If it keeps happening, reload the page.
            </p>
            <button
                type="button"
                onClick={reset}
                className="bg-text text-bg mx-auto rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-85"
            >
                Try again
            </button>
        </main>
    );
}
