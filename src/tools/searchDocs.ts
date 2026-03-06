export async function searchDocs(query: string) {
    const res = await fetch(
        "https://4sllan.github.io/nuxt-umbu/llms.txt"
    )

    const text = await res.text()

    const lines = text.split("\n")

    const results = lines.filter((line) =>
        line.toLowerCase().includes(query.toLowerCase())
    )

    return results.slice(0, 10).join("\n")
}