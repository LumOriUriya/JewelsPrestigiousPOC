# Luxury jewelry web benchmark

Research for the JewelsPrestigiousPOC redesign, December 2026. Captured in headless Chrome at 1440×900 (desktop) and 390×844 (phone).

Screenshots are kept locally in `research/shots/` and are not published (they are third-party sites; see `.gitignore`). Nothing from these sites (assets, copy, names) is used on our site.

## Sites studied (12)

| # | Site | Type | Desktop + phone pair |
|---|---|---|---|
| 1 | guberman-diamonds.pages.dev | Studio piece, **the reference Uriya set as the minimum bar** | `guberman.jpg`, `guberman-2.jpg` |
| 2 | prodiam.co.za/oldest | Diamond cutter, WebGL scroll story (code MIT on GitHub) | `prodiam-0/1.jpg` |
| 3 | webgi-jewelry.vercel.app | Real-time ray-traced ring demo (WebGi, commercial engine) | `webgi-0/1.jpg` |
| 4 | graff.com | Maison | `graff-0/1.jpg` |
| 5 | messika.com | Maison | `messika-0/1.jpg` |
| 6 | boucheron.com | Maison | `boucheron-0/1.jpg` |
| 7 | vancleefarpels.com | Maison | `vca-0/1.jpg` |
| 8 | cartier.com | Maison | `cartier-0.jpg` |
| 9 | tiffany.com | Maison | `tiffany-0.jpg` |
| 10 | chopard.com | Maison | `chopard-0.jpg` |
| 11 | arozjewelry.com | Awwwards SOTD (2021) | `aroz-0/1.jpg` |
| 12 | maisonboursier.com | Engraver, Awwwards-listed | `boursier-0/1.jpg` |

Also checked but dropped:
- bulgari.com refuses headless browsers ("Access Denied").
- orejewelry.com (Awwwards SOTD 2022) is now a domain for sale.
- floemajewelry.com no longer resolves.

## The reference: guberman-diamonds.pages.dev

- **Concept.** One page, one story in five chapters, "01 / 05" to "05 / 05":
  1. choose the stone;
  2. melt the gold;
  3. cast the band;
  4. quench it ("let it hiss");
  5. set the diamond.
- **Imagery.** Photoreal product-only frames: a loose brilliant floating over ivory plaster, a cast-iron crucible of gold grain on slate, molten gold pouring into a mould, the ring hissing in a glass bowl, and four claws closing on the stone. The light is soft window light with long shadow bars on the wall. There are no people. Every frame is a still-life set.
- **Technique.**
  - 4 short MP4 clips (`c1–c4.mp4`, about 2.2 MB in total), decoded with mp4box.js + WebCodecs and drawn on a single `<canvas>`.
  - The clips are scrubbed by scroll with Lenis smooth scrolling.
  - The look is consistent with AI image-to-video clips chained start frame to end frame.
- **Typography.**
  - Headings: Cormorant Garamond 500, uppercase, very large, two short lines ("CHOOSE / THE STONE.").
  - Body: Cormorant italic in one sentence of under 12 words.
  - UI: Jost, small uppercase, letter-spaced. The CTA is a "Book a visit" outline pill.
- **Palette.** Ivory `rgb(233,224,210)` with warm brown ink `rgb(43,36,28)`; the slate supplies the only dark.
- **Pacing.** About 6000 px of scroll for 5 chapters. One idea per screen, and the text always sits on the opposite side of the product.
- **Phone.** The same film, cropped tall, with the text block lower down over a soft gradient. It reads as premium on a phone too.

## Patterns across the field

1. **The product is the only subject.**
   - Graff: a diamond on a malachite chessboard.
   - Messika: a necklace on dark crystal.
   - Boucheron: rows of 4 pieces on a starry black ground.
   - Tiffany: a product grid on light grey seamless.
   
   The best work puts the piece on a *set* (stone, slate, malachite, plaster) rather than on a plain cut-out, but the piece always stays the hero. Note: VCA and Boucheron still use models on the home page; the guberman reference and Graff's set pieces show that you don't need them.
2. **Two backgrounds only.** Either deep black (`#000` at Messika, Tiffany and Bulgari; Cartier `#1d1c1c`) or warm ivory and plaster. No pure white behind gems.
3. **Very few words.** Above the fold: Cartier 28 words, VCA and Messika 34–38, guberman about 15. Headings are 2–4 words.
4. **Serif display, quiet sans UI.** Serif headings (Graff "Forever Yours", "Unmistakably Graff") with a small tracked sans for navigation. Primary CTAs have 0 radius at Graff, VCA, Messika, Cartier and Tiffany (guberman uses an outline pill).
5. **Motion is slow and scroll-tied.**
   - Scrubbed film: guberman and prodiam.
   - Slow cross-fades: the maisons.
   - No bouncy UI.
   - Lenis smooth scroll at guberman and prodiam.
6. **Prices.** Shown at VCA, Cartier and Tiffany; hidden for high jewellery at Graff and Bulgari.
7. **Diamond rendering in code exists.**
   - prodiam renders a real refractive diamond in three.js (MIT), cut from rough to brilliant on scroll.
   - webgi ray-traces rings live, but WebGi needs a commercial licence.
8. **Everyone loses the first impression to cookie and locale modals.** That's an easy win for us: no modal on load.

## Top 3 and what we take

1. **guberman-diamonds:** a photoreal still-life film with one idea per screen and two-line uppercase serif chapters on warm ivory. This is the bar for our atelier film.
2. **prodiam /oldest:** a diamond-first story on black and a real refractive diamond shader under MIT. It is a code route to a believable diamond without paid generation.
3. **Graff:** set design around a single piece (malachite, deep emerald) and big serif statements with almost no copy. This is the model for our category and feature imagery.

## What changed on our site after this benchmark

- **No people anywhere.**
  - The couple was removed with the /gold/ page, which itself was removed.
  - Bright, mixed lifestyle shots (paper, flowers, mirror, book page) were replaced with product-only emerald and aquamarine pieces on black and grey.
  - Sources are in `CREDITS.md`.
- **The light theme moved from stark white to warm ivory** (`#F3EDE3` with `#17130E` ink), in line with the reference.
- **Admin:** product grid with large 4:5 photos, search, category and state filters, keyboard-accessible cards, and the admin email no longer shown on the login card.

## Gap against the reference (honest)

Our atelier film (`film/ring`) is rendered in three.js. Next to the guberman film it reads as CG: the clay-like gold nuggets, the flat studio, no photoreal pour or steam. Two routes reach the reference level:

- **Higgsfield image-to-video.**
  - This is the same pipeline used on TabunHatzoani: 5 stills, then 4 start-to-end clips.
  - A quote today for 4 × 5 s clips is **140 credits**; the account has **1.25** (free plan).
  - This is blocked until credits are added.
- **A code-only upgrade.** Real refractive diamond (prodiam's MIT shader), HDRI studio lighting and a slate/plaster set. It would be better than today but still not photoreal molten gold or steam, so it doesn't meet the bar on its own.

Free stock (Wikimedia Commons, Pexels) gives clean product-only stills, but not a consistently lit set series like the reference. That also needs either generation credits or a real shoot of the shop's pieces.
