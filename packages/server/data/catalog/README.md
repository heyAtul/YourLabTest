# Health-food catalog (India)

6,636 everyday foods sold in India and marketed for health, from 169 brands, collected in November 2026. Each file holds one app category. Load the catalog with `npm run seed:catalog` (see below).

| File | Category | Products |
|---|---|---|
| masalas.json | Masalas | 637 |
| spices.json | Spices | 750 |
| breakfast-cereals.json | Breakfast Cereals | 66 |
| oats.json | Oats | 107 |
| muesli-granola.json | Muesli & Granola | 102 |
| peanut-nut-butters.json | Peanut & Nut Butters | 128 |
| health-drinks.json | Health Drinks | 142 |
| protein-energy-bars.json | Protein & Energy Bars | 113 |
| healthy-snacks.json | Healthy Snacks | 557 |
| honey.json | Honey | 119 |
| ghee.json | Ghee | 84 |
| cooking-oils.json | Cooking Oils | 264 |
| atta-flours.json | Atta & Flours | 419 |
| millets-grains.json | Millets & Grains | 564 |
| dry-fruits-nuts.json | Dry Fruits & Nuts | 503 |
| seeds-superfoods.json | Seeds & Superfoods | 320 |
| green-herbal-tea.json | Green & Herbal Tea | 531 |
| chyawanprash.json | Chyawanprash | 40 |
| herbal-juices-acv.json | Herbal Juices & ACV | 237 |
| healthy-biscuits.json | Healthy Biscuits | 154 |
| baby-kids-food.json | Baby & Kids Food | 147 |
| salt.json | Salt | 97 |
| sweeteners-jaggery.json | Sweeteners & Jaggery | 167 |
| dals-pulses.json | Dals & Pulses | 388 |

## Record format

```json
{
  "name": "Bagrry's Corn Flakes Plus Original & Healthier",
  "brand": "Bagrry's",
  "category": "Breakfast Cereals",
  "subCategory": "Corn Flakes",
  "packSizes": ["1.2 kg", "1 kg", "800 g", "475 g", "300 g"],
  "ingredients": "Golden Corn, Wheat Fibre",
  "claims": ["Helps You Stay Fit", "Source of Protein", "2X Fibre vs Regular Corn flakes", "Made with Golden Corn"],
  "sourceUrl": "https://bagrrys.com/products/cornflakes-original-and-healthier",
  "imageUrl": "https://bagrrys.com/cdn/shop/files/1_9_7033f41b-7f0e-49e9-9a76-51fff045763c.jpg?v=1731059842"
}
```

- `name`, `brand`, `category` and `sourceUrl` are always present. The other fields are included only when the source page showed them.
- `name` starts with the brand, matching the existing Protein products (for example "MuscleBlaze Whey Active"). It leaves out pack sizes. Each record is one distinct product, with its pack sizes merged into `packSizes`.
- `ingredients` (777 products) is copied word for word from the brand's page.
- `claims` are the brand's own marketing claims, taken from product names, tags or pages. Nobody has verified them. That is the reason they are worth testing, and the app labels them "Brand claims".

## Where the data came from

- **Brand websites (6,371 products)**, from four kinds of source:
  - official product pages and sitemaps (MDH, Everest, Patanjali, Aashirvaad, Fortune, Horlicks and others)
  - public Shopify storefront catalogues for D2C brands (Pintola, Yoga Bar, MyFitness, Slurrp Farm and others)
  - the WooCommerce Store API (Gramiyum, Nuts About You)
  - published product feeds (for example, The Whole Truth's `llmFeed.json`)
- **Retailer listings (258 products)**, used where the brand's own site blocks automated access (Kellogg's, Nestlé, Quaker and True Elements via Amazon.in) or has no catalogue (Phab, Rostaa, some green-tea brands). 58 of these come from JioMart, BigBasket, Flipkart or HealthKart listings found through web search. Those pages render only in a browser, so the listing could not be re-fetched. Most are Rostaa, Twinings, Typhoo, Lipton, Phab and Gemini products.
- **Open Food Facts (7 products).**

The following were excluded: protein powders, capsules and tablets, Ayurvedic medicines, infant formula, cosmetics, combos, gift boxes and samplers, perishable dairy and bakery, plain black tea, and items out of stock on a brand store that is otherwise selling. Most brands sell more products on marketplaces than this catalogue lists.

## Known gaps

- **Eastern:** the official site blocks automated access, so only Orkla India's store listings are included.
- **MDH:** some well-known products (Kasoori Methi, plain Chaat Masala) are missing from the official site, so they are missing here too.
- **Partial ranges:**
  - Tata Soulfull: its store has closed, leaving only Tata Nutrikorner and press releases.
  - Unibic: the health range is sold only on quick-commerce apps.
  - Timios: only the first page of its FirstCry listing could be read.
  - Complan VieMax: no flavours.
- **Missing entirely:** Down To Earth (site offline), Ketofy (out of stock everywhere) and Saffola FITTIFY (discontinued).

## Loading into MongoDB

```bash
cd packages/server
npm run seed:catalog -- --dry-run   # report only, writes nothing
npm run seed:catalog                # upsert brands and products
npm run seed:catalog -- --rollback  # delete everything this seed inserted
```

- **Re-running:** upserts are keyed on (category, brandId, name). Running the seed again refreshes details but never duplicates products or resets votes.
- **Brand records:** one brand document is created per (brand, category). This matches how `createBrand` stores brands.
- **Rollback:** every inserted document is tagged `seedBatch: "india-health-foods-2026-11"`, and `--rollback` deletes by that tag.
- **DNS errors:** if Node can't resolve the `mongodb+srv` address (`querySrv EBADRESP`), set `MONGO_DNS_SERVERS=8.8.8.8,1.1.1.1` in `packages/server/.env`. Both `server.js` and this script read it.
