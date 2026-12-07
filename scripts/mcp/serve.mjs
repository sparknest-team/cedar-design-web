import { realpath } from 'node:fs/promises'
import { createHttpApp } from './http.mjs'

if (!process.argv[2]) throw new Error('Usage: node serve.mjs <snapshot directory>')
const app = createHttpApp(await realpath(process.argv[2]))
const host = process.env.HOST || '127.0.0.1'
app.listen(Number(process.env.PORT || 4319), host, () => console.log(`Cedar MCP is listening on ${host}`))
