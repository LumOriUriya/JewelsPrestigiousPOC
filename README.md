# JewelsPrestigiousPOC

Luxury jewelry showcase (monochrome editorial, interactive hero film) by Lumou. A demo site, `noindex` until a real launch.

- One neutral demo brand (`brands.js`). No real shop's name, logo, address, phone or rating may appear on the site.
- Everything brand-specific is in `brands.js`. Generic wording in Hebrew, English, Russian and Arabic is in `i18n.js` (picked from the browser language, or `?lang=`).
- Catalog and site settings come from the shared Supabase "LumOU DB" (one schema per site; the schema name is technical only and never shown). The built-in demo data in `data.js` is the fallback.
- `admin.html`: Google sign-in (LumOriUriya only). Products, plus "הגדרות אתר": name, address, phone (needs `supabase/settings.sql`). No logo upload.
- Accessibility statement: `accessibility.html`. One button pauses all motion.

## Credits
- Product and store photos: [Pexels](https://www.pexels.com) (Pexels License), placeholders until each shop sends its own.
- Logos: original proposals by Lumou.
- Fonts: Google Fonts (OFL).
- Prices, product names and opening hours are demo values.
