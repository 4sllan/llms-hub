import { Server } from "@modelcontextprotocol/sdk/server/index.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import {
    ListToolsRequestSchema,
    CallToolRequestSchema
} from "@modelcontextprotocol/sdk/types.js"

import { getNuxtUmbuDocs } from "./tools/nuxtUmbuDocs.js"
import { searchDocs } from "./tools/searchDocs.js"
import { searchLlms } from "./tools/searchLlms.js"

const server = new Server(
    {
        name: "llms-hub",
        version: "0.1.0"
    },
    {
        capabilities: {
            tools: {}
        }
    }
)

/**
 * Lista de tools disponíveis
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "search_llms_docs",
                description: "Search documentation from any llms.txt",
                inputSchema: {
                    type: "object",
                    properties: {
                        url: {
                            type: "string",
                            description: "URL of llms.txt"
                        },
                        query: {
                            type: "string",
                            description: "Search term"
                        }
                    },
                    required: ["url", "query"]
                }
            }
        ]
    }
})

/**
 * Execução da tool
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "search_docs") {

        const query = String(request.params.arguments?.query ?? "")

        const results = await searchDocs(query)

        return {
            content: [
                {
                    type: "text",
                    text: results
                }
            ]
        }
    }
    if (request.params.name === "nuxt_umbu_docs") {

        const docs = await getNuxtUmbuDocs()

        return {
            content: [
                {
                    type: "text",
                    text: docs
                }
            ]
        }
    }
    if (request.params.name === "search_llms_docs") {

        const url = String(request.params.arguments?.url ?? "")
        const query = String(request.params.arguments?.query ?? "")

        const results = await searchLlms(url, query)

        return {
            content: [
                {
                    type: "text",
                    text: results
                }
            ]
        }
    }

    throw new Error("Tool not found")
})

const transport = new StdioServerTransport()
await server.connect(transport)