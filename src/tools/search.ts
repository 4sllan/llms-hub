export function searchDocs(query: string, docs: string) {
    const lines = docs.split("\n")

    return lines.filter(line =>
        line.toLowerCase().includes(query.toLowerCase())
    )
}