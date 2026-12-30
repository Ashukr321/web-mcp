import type { ReactNode } from "react";
import { DocsLayoutView } from "@/views/docs-layout";

export default function DocsLayout({ children }: { children: ReactNode }) {
    return <DocsLayoutView locale="en">{children}</DocsLayoutView>;
}
