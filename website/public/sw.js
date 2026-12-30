// Pages: network first, then cache, then the home page. Static files: cache first.
// Bump the version when files under /content or /icons change without a new name.
const CACHE = "web-mcp-v2";
const STATIC = /^\/(_next\/static|icons|content)\//;

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) => cache.add("/"))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE)
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

async function store(request, response) {
    if (response.ok)
        await (await caches.open(CACHE)).put(request, response.clone());
    return response;
}

self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== "GET" || url.origin !== location.origin) return;

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then((response) => store(request, response))
                .catch(
                    async () =>
                        (await caches.match(request)) ??
                        (await caches.match("/")) ??
                        Response.error(),
                ),
        );
    } else if (STATIC.test(url.pathname)) {
        event.respondWith(
            caches
                .match(request)
                .then(
                    (hit) =>
                        hit ??
                        fetch(request).then((response) =>
                            store(request, response),
                        ),
                ),
        );
    }
});
