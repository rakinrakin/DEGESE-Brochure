# DEGESE Brochure: *Digitising Road Infrastructure*

Three design versions of the SELISE × DEGES brochure, exported from Figma ([Sketch Book, Page 19](https://www.figma.com/design/vNBos8Uy0x1Dg1EFaSs1Xu/Sketch-Book?node-id=647-444)).

| Version | Format | Pages | PDF | HTML |
|---|---|---|---|---|
| **V1** | 16:9 (1920 × 1080) | Front: cover + intro · Back: nine topics | [PDF](V1/DEGESE-Brochure-V1.pdf) | [HTML](V1/DEGESE-Brochure-V1.html) |
| **V2** | A4 (595 × 842 pt) | Front: cover + SELISE in practice · Back: nine topics + contact | [PDF](V2/DEGESE-Brochure-V2.pdf) | [HTML](V2/DEGESE-Brochure-V2.html) |
| **V3** | A4 (595 × 842 pt) | Front: cover + first three topics · Back: remaining topics + contact | [PDF](V3/DEGESE-Brochure-V3.pdf) | [HTML](V3/DEGESE-Brochure-V3.html) |

Each version folder holds:

- `DEGESE-Brochure-V*.pdf`: both pages as a vector PDF, printed from the HTML with headless Chrome
- `DEGESE-Brochure-V*.html`: the two pages as HTML/CSS with real, selectable text (the source of the PDF and PNGs)
- `V*-front.png`, `V*-back.png`: full-resolution images of each page

The `previews/` folder has one image per version showing both pages together.

## Changes since the Figma export

The PDFs and PNGs are generated from the HTML, which has moved on from the Figma frames listed below:

- **Copy (all versions):** the same text in V1, V2 and V3. Each of the nine topics describes what the tool does, followed by the SELISE reference; research findings are no longer quoted per topic. Land Acquisition is replaced by Site Monitoring.
- **Cover:** new subtitle and intro, plus two statistics (HKA, CRUX Insight, Ninth Annual Report, 2026).
- **Back pages:** no closing copy. V2 and V3 end with SELISE Group AG contact details.
- **Client references:** V3 shows the client logo with each reference.
- **Photo credit:** "Norderelbbrücke, A 1 (visualisation)" is on every cover.

## HTML versions

The HTML pages are based on the Figma frames and share `assets/`:

- `assets/brochure.css`: fonts, colours, the partner logos and the A4 topic layout
- `assets/brochure.js`: scales the pages to fit the browser window
- `assets/images/`: photos (JPEG) and logos (SVG, exported from Figma)
- `assets/fonts/`: Lato 2.0 and Poppins (both SIL Open Font License); Lato SemiBold isn't on Google Fonts, so the fonts are bundled

To view, open `index.html` (tabs for V1, V2, V3) or any version's HTML file in a browser. If you open it straight from disk, keep the whole repo folder together so the `../assets` paths resolve. **Print / Save as PDF** gives one design page per sheet: 16:9 for V1, A4 for V2 and V3. In Chrome, turn on *Background graphics* in the print dialog.

## V1: 16:9

![V1 preview](previews/V1-preview.png)

## V2: A4

![V2 preview](previews/V2-preview.png)

## V3: A4

![V3 preview](previews/V3-preview.png)

## Source frames in Figma

| Version | Front | Back |
|---|---|---|
| V1 | Brochure 16:9 — Page 3 (refined) `663:1551` | Brochure 16:9 — Page 4 (refined) `663:1562` |
| V2 | Brochure A4 (showcase) — Page 4 `663:1465` | Brochure A4 (showcase) — Page 3 `663:1438` |
| V3 | Brochure A4 — Page 5 `663:1586` | Brochure A4 — Page 6 `663:1603` |
