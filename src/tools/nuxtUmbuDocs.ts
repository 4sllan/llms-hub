export async function getNuxtUmbuDocs() {
    const res = await fetch("https://4sllan.github.io/nuxt-umbu/llms.txt")

    if (!res.ok) {
        throw new Error("Failed to fetch nuxt-umbu docs")
    }

    return await res.text()
}