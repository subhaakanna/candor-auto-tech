# Images: sources and replacements

All files are in `src/assets/images/`. To replace one, save the new file under the same name.

## Supplied by Candor

| File                                  | Source                    |
| ------------------------------------- | ------------------------- |
| `branding/candor-logo.png`            | Supplied logo, unchanged  |
| `products/iclay-21-powder.jpg`        | Product catalogue, page 2 |
| `products/iclay-21-gel.jpg`           | Product catalogue, page 2 |
| `products/iclay-21-grades-powder.jpg` | Product catalogue, page 2 |
| `products/iclay-21-bag.jpg`           | Product catalogue, page 2 |
| `products/iclay-21-pallets.jpg`       | Product catalogue, page 2 |

The ICLAY 21 photos were extracted from the PDF and are small (350 to 620 px wide). Please supply the
original photographs.

The site icons in `public/` (`favicon.ico`, `favicon-48.png`, `favicon-192.png` and
`apple-touch-icon.png`) are made from the supplied logo.

## Sharing picture

`public/social/candor-auto-technologies.jpg` (1200 × 630 px) appears when a page is shared on WhatsApp,
LinkedIn, Facebook or X. It shows the supplied logo, unchanged, and two of the stock photographs listed
below: `products/industrial-minerals.jpg` and `products/pigments-additives.jpg`.

To replace it, save the new picture under a **new** name and update `shareImage` in
`src/data/company.ts`. The networks remember pictures by address, so a file saved under the old name can
keep showing the old picture.

`public/og-image.jpg` is the previous sharing picture. The site no longer uses it, so it can be deleted.

## Replace first

| File                            | Why                                                                                                                                                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hero/pigment-powders-wide.jpg` | Homepage hero. Taken from the supplied homepage reference and enlarged about three times, with the area behind the original curve rebuilt. Supply the original at 2000 px wide or more, and confirm the right to use it. |
| `hero/pigment-powders.jpg`      | The same picture, cropped, on the Products page.                                                                                                                                                                         |

## Temporary stock photographs

These illustrate a material or an industry. They do **not** show Candor's products, premises or
associated companies. Replace them with Candor photographs where possible.

All are free photographs from Unsplash, covered by the
[Unsplash License](https://unsplash.com/license), which allows commercial use and editing without
attribution. One was edited: four small labels of another company were removed from `silos.jpg`.

| File                                   | Used for                                    | Photographer           | Original                                                                                                    |
| -------------------------------------- | ------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| `products/industrial-minerals.jpg`     | Industrial Minerals                         | Dylan McLeod           | [View](https://unsplash.com/photos/brown-and-white-stone-fragments-4X5ySjDNLPg)                             |
| `products/specialty-products.jpg`      | Specialty Products (the jar contains flour) | Melvyn Swingler        | [View](https://unsplash.com/photos/a-clear-glass-with-ice-3QUjlWVH-HY)                                      |
| `products/pigments-additives.jpg`      | Pigments & Additives                        | Nina Luong             | [View](https://unsplash.com/photos/silver-bowl-lot-on-brown-surface-bj0J8RftIK4)                            |
| `industries/paints-coatings.jpg`       | Paints & Coatings                           | Ximena Balderas        | [View](https://unsplash.com/photos/a-close-up-of-a-group-of-paint-cans-XwCMpO5TkRc)                         |
| `industries/plastics.jpg`              | Plastics                                    | Alexander Grey         | [View](https://unsplash.com/photos/blue-and-white-square-beads-ooxMySOfRRU)                                 |
| `industries/rubber.jpg`                | Rubber                                      | Goh Rhy Yan            | [View](https://unsplash.com/photos/assorted-verhicle-tire-lot-ud0twV98uvg)                                  |
| `industries/inks.jpg`                  | Inks                                        | Lucas K                | [View](https://unsplash.com/photos/blue-and-orange-smoke-wQLAGv4_OYs)                                       |
| `industries/construction-building.jpg` | Construction & Building                     | Tolu Olubode           | [View](https://unsplash.com/photos/gray-concrete-building-under-construction-PlBsJ5MybGc)                   |
| `industries/other-industrial.jpg`      | Other Industrial Uses                       | Kier in Sight Archives | [View](https://unsplash.com/photos/a-colorful-bundle-of-electrical-wires-on-a-light-background-Sbxf5Dbyerk) |
| `facilities/silos.jpg`                 | Homepage, About Candor                      | Waldemar Brandt        | [View](https://unsplash.com/photos/white-and-blue-factory-under-blue-sky-during-daytime-7kSnMLGoR9w)        |
| `facilities/warehouse-sacks.jpg`       | Homepage and About, supply network          | Zemos                  | [View](https://unsplash.com/photos/a-warehouse-filled-with-stacks-of-white-bags-qHo65Xyzcvo)                |
| `facilities/processing-plant.jpg`      | About page banner                           | Chris Linnett          | [View](https://unsplash.com/photos/a-large-factory-building-next-to-a-body-of-water-EeqxbxILScA)            |
| `facilities/warehouse-racking.jpg`     | Industries page banner                      | CHUTTERSNAP            | [View](https://unsplash.com/photos/brown-cardboard-boxes-on-white-metal-rack-BNBA1h-NgdY)                   |
