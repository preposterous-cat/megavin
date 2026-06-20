import {getCliClient} from 'sanity/cli'
import {readFileSync} from 'fs'
import {fileURLToPath} from 'url'
import {dirname, resolve} from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function main() {
  const client = getCliClient({projectId: '6o5i77w4', dataset: 'production'})

  const raw = readFileSync(resolve(__dirname, 'seed-clean.ndjson'), 'utf-8')
  const lines = raw.trim().split('\n')

  console.log(`Importing ${lines.length} documents...`)
  for (let i = 0; i < lines.length; i++) {
    try {
      const doc = JSON.parse(lines[i])
      if (doc._id) {
        await client.createOrReplace(doc)
      } else {
        delete doc._id
        await client.create(doc)
      }
      const label = doc.name || doc.title || doc.label || doc.headline || String(doc.year || '')
      console.log(`  [OK] ${doc._type} — ${label}`)
    } catch (err) {
      console.error(`  [FAIL] line ${i + 1}: ${err.message}`)
    }
  }
  console.log('Done!')
}

main()
