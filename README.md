# CampCheck

Ein Camping-Ratgeber mit Artikeln, Themenseiten und Packlisten. Next.js exportiert die
Website als statische Dateien nach `out/`. Die veröffentlichte Website läuft auf Vercel.

## Lokal starten

Unter WSL (Ubuntu) im Projektordner mit Node.js 24:

```sh
npm ci
npm run dev
```

Die Vorschau öffnet sich unter http://localhost:3000. `npm run build` baut die statische
Version für die Veröffentlichung. Beiträge stehen als Markdown in `content/posts/`.
Den Dateinamen oder die Kategorie bestehender Beiträge nur ändern, wenn die alte URL
weitergeleitet wird. Die Reihenfolge der Einstiegs-Ratgeber steht in
`components/StarterGuides.tsx`. Für ein eigenes Titelbild die Datei unter `public/images/`
ablegen und im Beitrag `image`, `imageAlt` und bei Bedarf `imageCaption` ergänzen.
Titelbilder sind optional.

## Betreiberangaben ergänzen

Die Angaben stehen zentral in `lib/site-details.ts`. Die Felder für Betreiber,
Kontaktadresse, redaktionellen Namen und Datenschutzhinweise sind zur Vorbereitung leer.
Die Kontaktseite zeigt bei hinterlegter Adresse einen E-Mail-Link. Die leeren Seiten für
Kontakt, Impressum und Datenschutz bleiben in der Vorschau über ihre direkten URLs
erreichbar. Sie stehen erst mit Inhalt in der Navigation und der Sitemap.

Bei Bedarf lässt sich im Frontmatter eines Beitrags ein eigener Autor hinterlegen.
Ein Newsletter kann später als separater Dienst angebunden werden.

## Veröffentlichung

Vor der Veröffentlichung Betreiberangaben und Datenschutzhinweise vervollständigen und
den vorgesehenen Produktionsbranch in Vercel prüfen. Die Vorschau mit den Packlisten,
einem Artikel und der Kontaktseite prüfen. Nach der Veröffentlichung Indexierung und
Suchleistung über die Google Search Console beobachten.
