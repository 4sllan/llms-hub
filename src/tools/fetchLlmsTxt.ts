export async function fetchLlmsTxt(url: string): Promise<string> {
    const res = await fetch(url)
    
    if (!res.ok) {
        throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`)
    }
    
    return await res.text()
}
