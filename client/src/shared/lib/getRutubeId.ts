export function getRutubeId(url:string): string | null {
    try {
        const parsed = new URL(url);
        const path = parsed.pathname; // /video/e34ad7d2b8d5f913fd869041b85e46d9/
        const parts = path.split("/").filter(Boolean); // ["video", "e34ad7d2b8d5f913fd869041b85e46d9"]

        if (parts.length >= 2 && parts[0] === "video") {
            return parts[1];
        }
    } catch (e) {
        console.error("Invalid URL", e);
    }

    return null; // если не удалось распарсить
}
