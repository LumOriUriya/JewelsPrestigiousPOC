# JewelsPrestigiousPOC

Luxury jewelry showcase (monochrome editorial, interactive hero film) by Lumou. A demo site, `noindex` until a real launch.

- One template, two brands: `?shop=smadar` (סמדר תכשיטים, Ra'anana) or `?shop=hanut-zahav` (חנות זהב, Kfar Saba). Default: `smadar`.
- Everything brand-specific is in `brands.js`. Generic wording in Hebrew, English, Russian and Arabic is in `i18n.js` (picked from the browser language, or `?lang=`).
- Catalog and site settings come from the shared Supabase "LumOU DB" (schemas `smadar` and `hanut_zahav`). The built-in demo data in `data.js` is used when the DB is unreachable.
- `admin.html`: Google sign-in (LumOriUriya only). Products, plus "הגדרות אתר · לוגו" (needs `supabase/settings.sql`).
- Accessibility statement: `accessibility.html`. One button pauses all motion.

## Credits
- Product and store photos: [Pexels](https://www.pexels.com) (Pexels License), placeholders until each shop sends its own.
- Logos: original proposals by Lumou.
- Fonts: Google Fonts (OFL).
- Prices, product names and opening hours are demo values.
