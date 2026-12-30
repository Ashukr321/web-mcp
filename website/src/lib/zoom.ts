export const ZOOM = {
    min: 70,
    max: 160,
    step: 10,
    initial: 100,
    key: "zoom",
} as const;

export function stepZoom(current: number, direction: 1 | -1): number {
    return Math.min(
        ZOOM.max,
        Math.max(ZOOM.min, current + direction * ZOOM.step),
    );
}

/** Runs before hydration. Anything but a whole step inside the limits is ignored. */
export const zoomScript = `try{var z=Number(localStorage.getItem("${ZOOM.key}"));if(z>=${ZOOM.min}&&z<=${ZOOM.max}&&z%${ZOOM.step}===0)document.documentElement.style.setProperty("--zoom",z+"%")}catch(e){}`;

const listeners = new Set<() => void>();

export function subscribeZoom(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
}

export function getZoom(): number {
    return (
        parseInt(
            document.documentElement.style.getPropertyValue("--zoom"),
            10,
        ) || ZOOM.initial
    );
}

export function setZoom(value: number) {
    document.documentElement.style.setProperty("--zoom", `${value}%`);
    try {
        localStorage.setItem(ZOOM.key, String(value));
    } catch {
        // storage is blocked: the zoom still applies until the page is reloaded
    }
    listeners.forEach((listener) => listener());
}
