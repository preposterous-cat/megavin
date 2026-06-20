import {getCliClient} from 'sanity/cli'
import {readFileSync} from 'fs'
import {fileURLToPath} from 'url'
import {dirname, resolve} from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function main() {
  const client = getCliClient({projectId: '6o5i77w4', dataset: 'production'})

  const raw = readFileSync(resolve(__dirname, 'seed-gallery.ndjson'), 'utf-8')
  const lines = raw.trim().split('\n')

  console.log(`Importing ${lines.length} gallery items...`)
  for (let i = 0; i < lines.length; i++) {
    try {
      const doc = JSON.parse(lines[i])
      await client.createOrReplace(doc)
      console.log(`  [OK] ${doc.title}`)
    } catch (err) {
      console.error(`  [FAIL] line ${i + 1}: ${err.message}`)
    }
  }
  console.log('Done!')
}

main()
