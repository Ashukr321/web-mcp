"use client";

import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useStrings } from "./locale-context";
import { getZoom, setZoom, stepZoom, subscribeZoom, ZOOM } from "@/lib/zoom";

const button =
    "grid h-full w-8 place-items-center text-muted transition-colors hover:bg-hover hover:text-text focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-40";

export function ZoomControls() {
    const t = useStrings();
    const zoom = useSyncExternalStore(
        subscribeZoom,
        getZoom,
        () => ZOOM.initial,
    );
    return (
        <div
            role="group"
            aria-label={t.pageZoom}
            className="border-line flex h-9 shrink-0 items-center overflow-hidden rounded-lg border max-[375px]:hidden"
        >
            <button
                type="button"
                aria-label={t.zoomOut}
                title={t.zoomOut}
                className={button}
                disabled={zoom <= ZOOM.min}
                onClick={() => setZoom(stepZoom(zoom, -1))}
            >
                <ZoomOut className="size-4" aria-hidden />
            </button>
            <output className="w-12 text-center text-xs tabular-nums max-sm:sr-only">
                {zoom}%
            </output>
            <button
                type="button"
                aria-label={t.zoomIn}
                title={t.zoomIn}
                className={button}
                disabled={zoom >= ZOOM.max}
                onClick={() => setZoom(stepZoom(zoom, 1))}
            >
                <ZoomIn className="size-4" aria-hidden />
            </button>
            <button
                type="button"
                aria-label={t.resetZoom}
                title={t.resetZoom}
                className={`${button} border-line border-l`}
                onClick={() => setZoom(ZOOM.initial)}
            >
                <RotateCcw className="size-3.5" aria-hidden />
            </button>
        </div>
    );
}
