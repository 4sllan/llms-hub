# LLMs Hub

Um MCP (Model Context Protocol) server para buscar documentação em arquivos `llms.txt`.

## Instalação

```bash
pnpm install
```

## Uso

### Como CLI

Busque diretamente via linha de comando:

```bash
pnpm dev <llms.txt url> <query>
```

Exemplo:
```bash
pnpm dev https://4sllan.github.io/nuxt-umbu/llms.txt auth
```

### Como MCP Server

Use o servidor MCP com clientes compatíveis:

```bash
echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_llms_docs","arguments":{"url":"https://4sllan.github.io/nuxt-umbu/llms.txt","query":"auth"}}}' | pnpm run server
```

## Desenvolvimento

```bash
pnpm build
```

## Ferramentas Disponíveis

- `search_llms_docs`: Busca em arquivos `llms.txt` por URL e query específicos