import { strings } from "./i18n";

export const site = {
    name: process.env.NEXT_PUBLIC_APP_NAME ?? "MCP and WebMCP Guide",
    shortName: "WebMCP",
    description: strings.en.description,
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    repo: "https://github.com/Ashukr321/web-mcp",
};
