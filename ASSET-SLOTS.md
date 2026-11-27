# Asset slots — MVP Window Studio

Every image/video placeholder on the site, with the exact file to supply. Drop each file at `public/media/<file>` in the repo (create folders as needed), then restart `npm run dev` or rebuild — the placeholder is swapped automatically. Sizes are the ideal minimum; larger is fine (Next.js compresses and serves AVIF/WebP). Video: MP4 H.264, no audio, 8–15s seamless loop; the matching `.jpg` still is used as its poster and for reduced-motion visitors.

**Total slots: 185**

## Brand (1)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `brand/og-default.jpg` | 1200×630 | image | Social share image |

## Home (3)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `home/hero.mp4` | 3840×2160 | video | Hero loop, 8–15s, no audio |
| `home/hero.jpg` | 3840×2160 | image | Hero still / video poster |
| `home/hero-mobile.jpg` | 1080×1920 | image | Hero portrait crop for phones |

## Home categories (6)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `categories/blinds-card.jpg` | 2000×2500 | image | Blinds signature photo |
| `categories/shades-card.jpg` | 2000×2500 | image | Shades signature photo |
| `categories/shutters-card.jpg` | 2000×2500 | image | Shutters signature photo |
| `categories/curtains-card.jpg` | 2000×2500 | image | Curtains & Drapes signature photo |
| `categories/motorized-card.jpg` | 2000×2500 | image | Motorized signature photo |
| `categories/motorized-card-wide.jpg` | 2880×1620 | image | Motorized wide bento card |

## Shop by need (6)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `needs/blackout.jpg` | 1600×1600 | image | Blackout close-up |
| `needs/privacy.jpg` | 1600×1600 | image | Privacy close-up |
| `needs/light-filtering.jpg` | 1600×1600 | image | Soft light close-up |
| `needs/energy-saving.jpg` | 1600×1600 | image | Energy saving close-up |
| `needs/child-safe.jpg` | 1600×1600 | image | Child-safe close-up |
| `needs/smart-home.jpg` | 1600×1600 | image | Smart home close-up |

## Motorized story (9)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `motorized/hero.mp4` | 3840×2160 | video | Shades lowering at sunset (locked frame) |
| `motorized/hero.jpg` | 3840×2160 | image | Hero still / video poster |
| `motorized/story.mp4` | 3840×2160 | video | Shade lowering/raising, tripod, locked frame |
| `motorized/remote.jpg` | 2000×2000 | image | Story still: remote |
| `motorized/app.jpg` | 2000×2000 | image | Story still: app |
| `motorized/voice.jpg` | 2000×2000 | image | Story still: voice |
| `motorized/schedules.jpg` | 2000×2000 | image | Story still: schedules |
| `motorized/battery.jpg` | 1600×1200 | image | Battery motor close-up |
| `motorized/hardwired.jpg` | 1600×1200 | image | Hardwired install close-up |

## How it works (4)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `how/consult.jpg` | 2000×1500 | image | Free consultation |
| `how/measure.jpg` | 2000×1500 | image | Precise measure |
| `how/make.jpg` | 2000×1500 | image | Made to order |
| `how/install.jpg` | 2000×1500 | image | Fitted for you |

## Category heroes (8)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `categories/blinds-hero.jpg` | 2880×1620 | image | Blinds wide room shot |
| `categories/blinds-hero-mobile.jpg` | 1080×1350 | image | Blinds portrait crop |
| `categories/shades-hero.jpg` | 2880×1620 | image | Shades wide room shot |
| `categories/shades-hero-mobile.jpg` | 1080×1350 | image | Shades portrait crop |
| `categories/shutters-hero.jpg` | 2880×1620 | image | Shutters wide room shot |
| `categories/shutters-hero-mobile.jpg` | 1080×1350 | image | Shutters portrait crop |
| `categories/curtains-hero.jpg` | 2880×1620 | image | Curtains & Drapes wide room shot |
| `categories/curtains-hero-mobile.jpg` | 1080×1350 | image | Curtains & Drapes portrait crop |

## Sub-type cards (16)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `products/blinds-wood-card.jpg` | 1600×2000 | image | Wood blinds |
| `products/blinds-faux-wood-card.jpg` | 1600×2000 | image | Faux wood blinds |
| `products/blinds-aluminium-card.jpg` | 1600×2000 | image | Aluminium blinds |
| `products/blinds-vertical-card.jpg` | 1600×2000 | image | Vertical blinds |
| `products/shades-roller-card.jpg` | 1600×2000 | image | Roller shades |
| `products/shades-zebra-card.jpg` | 1600×2000 | image | Zebra shades |
| `products/shades-honeycomb-card.jpg` | 1600×2000 | image | Honeycomb shades |
| `products/shades-roman-card.jpg` | 1600×2000 | image | Roman shades |
| `products/shades-solar-card.jpg` | 1600×2000 | image | Solar shades |
| `products/shades-sheer-card.jpg` | 1600×2000 | image | Sheer shades |
| `products/shutters-wood-card.jpg` | 1600×2000 | image | Wood shutters |
| `products/shutters-vinyl-card.jpg` | 1600×2000 | image | Vinyl shutters |
| `products/shutters-polycore-card.jpg` | 1600×2000 | image | Polycore shutters |
| `products/curtains-sheer-card.jpg` | 1600×2000 | image | Sheer curtains |
| `products/curtains-blackout-card.jpg` | 1600×2000 | image | Blackout drapes |
| `products/curtains-linen-card.jpg` | 1600×2000 | image | Linen curtains |

## Curtains extras (9)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `curtains/heading-pinch-pleat.jpg` | 1600×1600 | image | Pinch pleat heading close-up |
| `curtains/heading-wave.jpg` | 1600×1600 | image | Wave heading close-up |
| `curtains/heading-eyelet.jpg` | 1600×1600 | image | Eyelet heading close-up |
| `curtains/heading-ripplefold.jpg` | 1600×1600 | image | Ripplefold heading close-up |
| `curtains/hardware-rods.jpg` | 1600×1600 | image | Rods hardware |
| `curtains/hardware-tracks.jpg` | 1600×1600 | image | Tracks hardware |
| `curtains/hardware-manual.jpg` | 1600×1600 | image | Manual hardware |
| `curtains/hardware-motorized.jpg` | 1600×1600 | image | Motorized hardware |
| `curtains/motorized-track.mp4` | 1920×1080 | video | Motorized track opening |

## Product detail (64)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `products/blinds-wood-1.jpg` | 2400×2400 | image | Wood blinds: room |
| `products/blinds-wood-2.jpg` | 2400×2400 | image | Wood blinds: texture |
| `products/blinds-wood-3.jpg` | 2400×2400 | image | Wood blinds: mechanism |
| `products/blinds-wood-4.jpg` | 2400×2400 | image | Wood blinds: closed |
| `products/blinds-faux-wood-1.jpg` | 2400×2400 | image | Faux wood blinds: room |
| `products/blinds-faux-wood-2.jpg` | 2400×2400 | image | Faux wood blinds: texture |
| `products/blinds-faux-wood-3.jpg` | 2400×2400 | image | Faux wood blinds: mechanism |
| `products/blinds-faux-wood-4.jpg` | 2400×2400 | image | Faux wood blinds: closed |
| `products/blinds-aluminium-1.jpg` | 2400×2400 | image | Aluminium blinds: room |
| `products/blinds-aluminium-2.jpg` | 2400×2400 | image | Aluminium blinds: texture |
| `products/blinds-aluminium-3.jpg` | 2400×2400 | image | Aluminium blinds: mechanism |
| `products/blinds-aluminium-4.jpg` | 2400×2400 | image | Aluminium blinds: closed |
| `products/blinds-vertical-1.jpg` | 2400×2400 | image | Vertical blinds: room |
| `products/blinds-vertical-2.jpg` | 2400×2400 | image | Vertical blinds: texture |
| `products/blinds-vertical-3.jpg` | 2400×2400 | image | Vertical blinds: mechanism |
| `products/blinds-vertical-4.jpg` | 2400×2400 | image | Vertical blinds: closed |
| `products/shades-roller-1.jpg` | 2400×2400 | image | Roller shades: room |
| `products/shades-roller-2.jpg` | 2400×2400 | image | Roller shades: texture |
| `products/shades-roller-3.jpg` | 2400×2400 | image | Roller shades: mechanism |
| `products/shades-roller-4.jpg` | 2400×2400 | image | Roller shades: closed |
| `products/shades-zebra-1.jpg` | 2400×2400 | image | Zebra shades: room |
| `products/shades-zebra-2.jpg` | 2400×2400 | image | Zebra shades: texture |
| `products/shades-zebra-3.jpg` | 2400×2400 | image | Zebra shades: mechanism |
| `products/shades-zebra-4.jpg` | 2400×2400 | image | Zebra shades: closed |
| `products/shades-honeycomb-1.jpg` | 2400×2400 | image | Honeycomb shades: room |
| `products/shades-honeycomb-2.jpg` | 2400×2400 | image | Honeycomb shades: texture |
| `products/shades-honeycomb-3.jpg` | 2400×2400 | image | Honeycomb shades: mechanism |
| `products/shades-honeycomb-4.jpg` | 2400×2400 | image | Honeycomb shades: closed |
| `products/shades-roman-1.jpg` | 2400×2400 | image | Roman shades: room |
| `products/shades-roman-2.jpg` | 2400×2400 | image | Roman shades: texture |
| `products/shades-roman-3.jpg` | 2400×2400 | image | Roman shades: mechanism |
| `products/shades-roman-4.jpg` | 2400×2400 | image | Roman shades: closed |
| `products/shades-solar-1.jpg` | 2400×2400 | image | Solar shades: room |
| `products/shades-solar-2.jpg` | 2400×2400 | image | Solar shades: texture |
| `products/shades-solar-3.jpg` | 2400×2400 | image | Solar shades: mechanism |
| `products/shades-solar-4.jpg` | 2400×2400 | image | Solar shades: closed |
| `products/shades-sheer-1.jpg` | 2400×2400 | image | Sheer shades: room |
| `products/shades-sheer-2.jpg` | 2400×2400 | image | Sheer shades: texture |
| `products/shades-sheer-3.jpg` | 2400×2400 | image | Sheer shades: mechanism |
| `products/shades-sheer-4.jpg` | 2400×2400 | image | Sheer shades: closed |
| `products/shutters-wood-1.jpg` | 2400×2400 | image | Wood shutters: room |
| `products/shutters-wood-2.jpg` | 2400×2400 | image | Wood shutters: texture |
| `products/shutters-wood-3.jpg` | 2400×2400 | image | Wood shutters: mechanism |
| `products/shutters-wood-4.jpg` | 2400×2400 | image | Wood shutters: closed |
| `products/shutters-vinyl-1.jpg` | 2400×2400 | image | Vinyl shutters: room |
| `products/shutters-vinyl-2.jpg` | 2400×2400 | image | Vinyl shutters: texture |
| `products/shutters-vinyl-3.jpg` | 2400×2400 | image | Vinyl shutters: mechanism |
| `products/shutters-vinyl-4.jpg` | 2400×2400 | image | Vinyl shutters: closed |
| `products/shutters-polycore-1.jpg` | 2400×2400 | image | Polycore shutters: room |
| `products/shutters-polycore-2.jpg` | 2400×2400 | image | Polycore shutters: texture |
| `products/shutters-polycore-3.jpg` | 2400×2400 | image | Polycore shutters: mechanism |
| `products/shutters-polycore-4.jpg` | 2400×2400 | image | Polycore shutters: closed |
| `products/curtains-sheer-1.jpg` | 2400×2400 | image | Sheer curtains: room |
| `products/curtains-sheer-2.jpg` | 2400×2400 | image | Sheer curtains: texture |
| `products/curtains-sheer-3.jpg` | 2400×2400 | image | Sheer curtains: mechanism |
| `products/curtains-sheer-4.jpg` | 2400×2400 | image | Sheer curtains: closed |
| `products/curtains-blackout-1.jpg` | 2400×2400 | image | Blackout drapes: room |
| `products/curtains-blackout-2.jpg` | 2400×2400 | image | Blackout drapes: texture |
| `products/curtains-blackout-3.jpg` | 2400×2400 | image | Blackout drapes: mechanism |
| `products/curtains-blackout-4.jpg` | 2400×2400 | image | Blackout drapes: closed |
| `products/curtains-linen-1.jpg` | 2400×2400 | image | Linen curtains: room |
| `products/curtains-linen-2.jpg` | 2400×2400 | image | Linen curtains: texture |
| `products/curtains-linen-3.jpg` | 2400×2400 | image | Linen curtains: mechanism |
| `products/curtains-linen-4.jpg` | 2400×2400 | image | Linen curtains: closed |

## Swatches (18)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `swatches/fabric-ivory.jpg` | 800×800 | image | Ivory (fabric) |
| `swatches/fabric-linen.jpg` | 800×800 | image | Linen (fabric) |
| `swatches/fabric-oat.jpg` | 800×800 | image | Oat (fabric) |
| `swatches/fabric-stone.jpg` | 800×800 | image | Stone (fabric) |
| `swatches/fabric-sage.jpg` | 800×800 | image | Sage (fabric) |
| `swatches/fabric-olive.jpg` | 800×800 | image | Olive (fabric) |
| `swatches/fabric-clay.jpg` | 800×800 | image | Clay (fabric) |
| `swatches/fabric-charcoal.jpg` | 800×800 | image | Charcoal (fabric) |
| `swatches/wood-white.jpg` | 800×800 | image | Chalk white (wood) |
| `swatches/wood-oak.jpg` | 800×800 | image | Natural oak (wood) |
| `swatches/wood-honey.jpg` | 800×800 | image | Honey (wood) |
| `swatches/wood-walnut.jpg` | 800×800 | image | Walnut (wood) |
| `swatches/wood-espresso.jpg` | 800×800 | image | Espresso (wood) |
| `swatches/painted-pure-white.jpg` | 800×800 | image | Pure white (painted) |
| `swatches/painted-silk.jpg` | 800×800 | image | Silk (painted) |
| `swatches/painted-pearl.jpg` | 800×800 | image | Pearl (painted) |
| `swatches/painted-dove.jpg` | 800×800 | image | Dove grey (painted) |
| `swatches/painted-graphite.jpg` | 800×800 | image | Graphite (painted) |

## Gallery (12)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `gallery/project-01.jpg` | 1600×2400 | image | Sunlit living room |
| `gallery/project-02.jpg` | 2400×1600 | image | Calm main bedroom |
| `gallery/project-03.jpg` | 1600×2400 | image | Bay window shutters |
| `gallery/project-04.jpg` | 2400×1600 | image | Bright kitchen |
| `gallery/project-05.jpg` | 2400×1600 | image | Home office glare fix |
| `gallery/project-06.jpg` | 1600×2400 | image | Nursery blackout |
| `gallery/project-07.jpg` | 1600×2400 | image | Linen-layered lounge |
| `gallery/project-08.jpg` | 2400×1600 | image | Spa bathroom |
| `gallery/project-09.jpg` | 1600×2400 | image | Wood blinds study |
| `gallery/project-10.jpg` | 2400×1600 | image | Motorized great room |
| `gallery/project-11.jpg` | 1600×2400 | image | Roman shades dining |
| `gallery/project-12.jpg` | 2400×1600 | image | Sheer-softened bedroom |

## Reviews (6)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `reviews/r1.jpg` | 400×400 | image | Optional photo: Megan R. |
| `reviews/r2.jpg` | 400×400 | image | Optional photo: Carlos D. |
| `reviews/r3.jpg` | 400×400 | image | Optional photo: Priya S. |
| `reviews/r4.jpg` | 400×400 | image | Optional photo: Tom H. |
| `reviews/r5.jpg` | 400×400 | image | Optional photo: Ananya K. |
| `reviews/r6.jpg` | 400×400 | image | Optional photo: Rahul M. |

## Brand partners (6)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `partners/partner-1.svg` | 320×120 | logo | Manufacturer logo (transparent) |
| `partners/partner-2.svg` | 320×120 | logo | Manufacturer logo (transparent) |
| `partners/partner-3.svg` | 320×120 | logo | Manufacturer logo (transparent) |
| `partners/partner-4.svg` | 320×120 | logo | Manufacturer logo (transparent) |
| `partners/partner-5.svg` | 320×120 | logo | Manufacturer logo (transparent) |
| `partners/partner-6.svg` | 320×120 | logo | Manufacturer logo (transparent) |

## About (7)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `about/founder.jpg` | 1600×2000 | image | Founder portrait |
| `team/jordan.jpg` | 800×1000 | image | Headshot: Jordan Lee |
| `team/sophie.jpg` | 800×1000 | image | Headshot: Sophie Clarke |
| `team/arjun.jpg` | 800×1000 | image | Headshot: Arjun Rao |
| `about/showroom-1.jpg` | 2000×1333 | image | Showroom / van |
| `about/showroom-2.jpg` | 2000×1333 | image | Showroom / van |
| `about/showroom-3.jpg` | 2000×1333 | image | Showroom / van |

## Booking (1)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `book/consultant.jpg` | 1600×2000 | image | Consultant at a customer’s window |

## City: Austin (3)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `cities/austin-hero.jpg` | 2880×1620 | image | Austin local hero |
| `cities/austin-hero-mobile.jpg` | 1080×1350 | image | Austin hero portrait crop |
| `cities/austin-showroom.jpg` | 2000×1333 | image | Austin showroom exterior (contact page) |

## City: London (3)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `cities/london-hero.jpg` | 2880×1620 | image | London local hero |
| `cities/london-hero-mobile.jpg` | 1080×1350 | image | London hero portrait crop |
| `cities/london-showroom.jpg` | 2000×1333 | image | London showroom exterior (contact page) |

## City: Hyderabad (3)

| File (`public/media/…`) | Size (px) | Type | What to shoot |
|---|---|---|---|
| `cities/hyderabad-hero.jpg` | 2880×1620 | image | Hyderabad local hero |
| `cities/hyderabad-hero-mobile.jpg` | 1080×1350 | image | Hyderabad hero portrait crop |
| `cities/hyderabad-showroom.jpg` | 2000×1333 | image | Hyderabad showroom exterior (contact page) |
