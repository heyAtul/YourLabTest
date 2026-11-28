// Loads the health-food catalog in data/catalog/*.json into MongoDB.
//
//   npm run seed:catalog -- --dry-run    report what would change, write nothing
//   npm run seed:catalog                 upsert brands + products
//   npm run seed:catalog -- --rollback   delete every brand/product this seed inserted
//
// Upserts are keyed on (category, brandId, name), so re-running never duplicates
// products and never resets votes. Everything inserted carries `seedBatch`, which is
// what --rollback uses.
//
// If your network's DNS can't resolve mongodb+srv records, set
// MONGO_DNS_SERVERS=8.8.8.8,1.1.1.1 when running this script.

import 'dotenv/config'
import dns from 'node:dns'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MongoClient } from 'mongodb'

const SEED_BATCH = 'india-health-foods-2026-11'
const DATA_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'catalog')
const args = new Set(process.argv.slice(2))
const DRY_RUN = args.has('--dry-run')
const ROLLBACK = args.has('--rollback')

// Must match toBrandId() in product/product.service.js
const toBrandId = (str) => str.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')

async function loadCatalog() {
  const files = (await readdir(DATA_DIR)).filter((f) => f.endsWith('.json')).sort()
  const products = []
  const problems = []
  for (const file of files) {
    const rows = JSON.parse(await readFile(path.join(DATA_DIR, file), 'utf8'))
    rows.forEach((row, i) => {
      if (!row.name?.trim() || !row.brand?.trim() || !row.category?.trim()) {
        problems.push(`${file}[${i}] missing name/brand/category`)
        return
      }
      products.push({ ...row, brandId: toBrandId(row.brand) })
    })
  }
  return { files, products, problems }
}

async function main() {
  if (process.env.MONGO_DNS_SERVERS) dns.setServers(process.env.MONGO_DNS_SERVERS.split(',').map((s) => s.trim()))
  const client = new MongoClient(process.env.MONGO_DB_URL)
  await client.connect()
  const db = client.db(process.env.MONGO_DB_DATABASE)
  const brandsCol = db.collection('brands')
  const productsCol = db.collection('products')

  try {
    if (ROLLBACK) {
      const voted = await productsCol.countDocuments({ seedBatch: SEED_BATCH, votes: { $gt: 0 } })
      const p = await productsCol.deleteMany({ seedBatch: SEED_BATCH })
      const b = await brandsCol.deleteMany({ seedBatch: SEED_BATCH })
      console.log(`Rolled back ${p.deletedCount} products (${voted} had votes) and ${b.deletedCount} brands.`)
      return
    }

    const { files, products, problems } = await loadCatalog()
    if (problems.length) {
      console.error(`Invalid rows:\n  ${problems.join('\n  ')}`)
      process.exitCode = 1
      return
    }
    console.log(`Loaded ${products.length} products from ${files.length} files.`)

    // One brand document per (brandId, category), matching how createBrand() stores them.
    const brands = new Map()
    for (const p of products) {
      const key = `${p.category}::${p.brandId}`
      if (!brands.has(key)) brands.set(key, { name: p.brand.trim(), brandId: p.brandId, category: p.category })
    }

    const now = new Date()
    const brandOps = [...brands.values()].map((b) => ({
      updateOne: {
        filter: { brandId: b.brandId, category: b.category },
        update: { $setOnInsert: { ...b, createdAt: now, seedBatch: SEED_BATCH } },
        upsert: true,
      },
    }))

    const productOps = products.map((p) => {
      const details = {}
      for (const field of ['subCategory', 'packSizes', 'ingredients', 'claims', 'sourceUrl', 'imageUrl']) {
        const value = p[field]
        if (value !== undefined && value !== null && value !== '' && !(Array.isArray(value) && value.length === 0)) {
          details[field] = value
        }
      }
      return {
        updateOne: {
          filter: { category: p.category, 'brand.brandId': p.brandId, name: p.name.trim() },
          update: {
            $setOnInsert: {
              name: p.name.trim(),
              category: p.category,
              brand: { brandId: p.brandId, name: brands.get(`${p.category}::${p.brandId}`).name },
              createdAt: now,
              seedBatch: SEED_BATCH,
            },
            $set: details,
          },
          upsert: true,
        },
      }
    })

    if (DRY_RUN) {
      const existingBrands = await brandsCol.countDocuments({
        $or: [...brands.values()].map((b) => ({ brandId: b.brandId, category: b.category })),
      })
      const existingProducts = await productsCol.countDocuments({ seedBatch: SEED_BATCH })
      const byCategory = {}
      for (const p of products) byCategory[p.category] = (byCategory[p.category] || 0) + 1
      console.table(byCategory)
      console.log(`Dry run: ${brands.size} brands (${brands.size - existingBrands} new), ` +
        `${products.length} products (${existingProducts} already seeded earlier). Nothing written.`)
      return
    }

    const b = await brandsCol.bulkWrite(brandOps, { ordered: false })
    let inserted = 0
    let updated = 0
    for (let i = 0; i < productOps.length; i += 1000) {
      const r = await productsCol.bulkWrite(productOps.slice(i, i + 1000), { ordered: false })
      inserted += r.upsertedCount
      updated += r.modifiedCount
    }
    console.log(`Brands: ${b.upsertedCount} inserted, ${brands.size - b.upsertedCount} already existed.`)
    console.log(`Products: ${inserted} inserted, ${updated} updated.`)
  } finally {
    await client.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
