import { searchLlms } from "./tools/searchLlms.js"

const url = process.argv[2]
const query = process.argv[3]

if (!url || !query) {
    console.log("Usage:")
    console.log("pnpm dev <llms.txt url> <query>")
    process.exit(1)
}

const result = await searchLlms(url, query)

console.log(result)