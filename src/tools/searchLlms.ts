import { fetchLlmsTxt } from "./fetchLlmsTxt"

export async function searchLlms(url: string, query: string) {
    const text = await fetchLlmsTxt(url)

    const lines = text.split("\n")

    const results = lines.filter((line) =>
        line.toLowerCase().includes(query.toLowerCase())
    )

    return results.slice(0, 15).join("\n")
}