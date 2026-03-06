import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { glob } from "glob"

export async function getDocs() {
    const files = await glob("content/**/*.md")

    const docs = files.map((file) => {
        const raw = fs.readFileSync(file, "utf-8")
        const { data, content } = matter(raw)

        return {
            title: data.title || path.basename(file),
            content
        }
    })

    return docs
}