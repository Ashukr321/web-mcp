import { expect, it } from "vitest";
import { stepZoom, ZOOM } from "@/lib/zoom";

it("steps by 10%, stops at both limits and resets to 100%", () => {
    expect(stepZoom(100, 1)).toBe(110);
    expect(stepZoom(100, -1)).toBe(90);
    expect(stepZoom(160, 1)).toBe(160);
    expect(stepZoom(70, -1)).toBe(70);
    expect(ZOOM.initial).toBe(100);
});
