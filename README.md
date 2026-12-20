# IIBXNG webshop 2.0, fase 1

Next.js 16, React 19, Three.js. Nederlands en Engels. Alles wordt statisch gegenereerd, het 3D-model laadt alleen in het Custom Lab.

## Starten

    npm install
    npm run dev            # http://localhost:3000
    npm run build && npm start
    npm run build:demo     # dezelfde winkel als losse map demo-dist/, zonder server

Tests (Chrome nodig): `node tests/e2e.mjs http://localhost:3000/nl` en `node tests/schema.mjs`.

## Online zetten op Vercel

Zet deze map in een GitHub-repo en importeer die in Vercel, of draai `npx vercel` in de map. Instellingen zijn niet nodig.

| Variabele | Betekenis |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Definitieve domeinnaam, voor canonical, hreflang en sitemap |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Pas op `true` zetten bij livegang. Standaard blokkeert de site zoekmachines |

## Waar zit wat

| Bestand | Inhoud |
| --- | --- |
| `src/lib/catalog.ts` | Producten, varianten, prijzen en collecties |
| `src/lib/design.ts` | Ontwerpmodel, palet, voorbeeldtarieven, bestandscontrole, ontwerpcode |
| `src/lib/store.tsx` | Winkelwagen, bewaarde ontwerpen en testbestellingen (in de browser) |
| `src/lib/seo.ts` | Titels, omschrijvingen en structured data |
| `src/lab/` | 3D-weergave, kleurkiezer, upload en editor |
| `tools/build_glove.py` | Bouwt het demonstratiemodel; daarna `tools/compress_glb.mjs` |
| `supabase/migrations/0001_init.sql` | Databaseschema met rollen en toegangsregels, nog nergens uitgevoerd |

## Nog in te vullen voor livegang

- Foto's in `public/img` zijn schermopnames van de huidige site; `src/ui/logo.ts` is overgetrokken.
- `RATES` en `PALETTE` in `src/lib/design.ts` zijn voorbeelden. `ZONE_CM` is gemeten op het demomodel.
- De checkout simuleert een betaling. Een echte checkout moet prijzen op de server berekenen.
- Uploads worden in de browser gecontroleerd. De server moet dat herhalen zodra bestanden worden opgeslagen.
- Voorwaarden, privacyverklaring en cookiebeleid ontbreken.

## Een productiegetrouw 3D-model aansluiten

Lever een GLB met de meshnamen `top, thumb, palm, wrist, cuff, piping, stitch, laces, strap, lining` en de drukzones `zone_hand, zone_wrist, zone_thumb` (UV 0-1). Vervang `public/models/glove-demo.glb` en pas `ZONE_CM` aan.
