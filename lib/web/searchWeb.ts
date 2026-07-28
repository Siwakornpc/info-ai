import { tavily } from "@tavily/core";

const tvly = tavily({
    apiKey: process.env.TAVILY_API_KEY!,
});

export type WebResult = {
    title: string;
    url: string;
    content: string;
};

export async function searchWeb(
    query: string
): Promise<WebResult[]> {
    const response = await tvly.search(query, {
        maxResults: 5,
        searchDepth: "basic",
    });

    return response.results.map((result) => ({
        title: result.title,
        url: result.url,
        content: result.content,
    }));
}