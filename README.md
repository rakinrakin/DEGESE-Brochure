# DEGESE Brochure: *Digitising Road Infrastructure*

Five design versions of the SELISE × DEGES brochure, exported from Figma ([Sketch Book, Page 19](https://www.figma.com/design/vNBos8Uy0x1Dg1EFaSs1Xu/Sketch-Book?node-id=647-444); V4 and V5 from [Page 20](https://www.figma.com/design/vNBos8Uy0x1Dg1EFaSs1Xu/Sketch-Book?node-id=684-981)).

| Version | Format | Pages | PDF | HTML |
|---|---|---|---|---|
| **V1** | 16:9 (1920 × 1080) | Front: cover + intro · Back: nine topics | [PDF](V1/DEGESE-Brochure-V1.pdf) | [HTML](V1/DEGESE-Brochure-V1.html) |
| **V2** | A4 (595 × 842 pt) | Front: cover + SELISE in practice · Back: nine topics + contact | [PDF](V2/DEGESE-Brochure-V2.pdf) | [HTML](V2/DEGESE-Brochure-V2.html) |
| **V3** | A4 (595 × 842 pt) | Front: cover + first three topics · Back: remaining topics + contact | [PDF](V3/DEGESE-Brochure-V3.pdf) | [HTML](V3/DEGESE-Brochure-V3.html) |
| **V4** | A4 (595 × 842 pt) | 8 pages: cover, introduction, SELISE in practice with client logos, nine topics, SELISE Group at a glance + contact | [PDF](V4/DEGESE-Brochure-V4.pdf) | [HTML](V4/DEGESE-Brochure-V4.html) |
| **V5** | A4 (595 × 842 pt) | 8 pages in a quadrant layout: half-page DEGES project photos, the same content as V4, a reworked *at a glance* page | [PDF](V5/DEGESE-Brochure-V5.pdf) | [HTML](V5/DEGESE-Brochure-V5.html) |

V1–V3 folders hold:

- `DEGESE-Brochure-V*.pdf`: both pages as a vector PDF, printed from the HTML with headless Chrome
- `DEGESE-Brochure-V*.html`: the two pages as HTML/CSS with real, selectable text (the source of the PDF and PNGs)
- `V*-front.png`, `V*-back.png`: full-resolution images of each page

V4 and V5 are exported straight from the Figma frames, so they match the design exactly:

- `DEGESE-Brochure-V4.pdf`: the eight pages at A4, each a 216 dpi image of the Figma frame with an invisible text layer, so the text can be searched and copied
- `DEGESE-Brochure-V4.html`: the same pages in the shared viewer, with the copy as a selectable text layer over each page image
- `V4-page-1.jpg` … `V4-page-8.jpg`: each page at 1785 × 2526 px

V5 follows the same pattern: `DEGESE-Brochure-V5.pdf`, `DEGESE-Brochure-V5.html` and `V5-page-1.jpg` … `V5-page-8.jpg`.

The `previews/` folder has one image per version showing all its pages together.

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

To view, open `index.html` (tabs for each version) or any version's HTML file in a browser. If you open it straight from disk, keep the whole repo folder together so the `../assets` paths resolve. **Print / Save as PDF** gives one design page per sheet: 16:9 for V1, A4 for V2 and V3. In Chrome, turn on *Background graphics* in the print dialog.

## V1: 16:9

![V1 preview](previews/V1-preview.png)

## V2: A4

![V2 preview](previews/V2-preview.png)

## V3: A4

![V3 preview](previews/V3-preview.png)

## V4: A4, 8 pages

![V4 preview](previews/V4-preview.png)

V4 adds an "Our Clients" logo grid to *SELISE in Practice*, each client's logo on its reference, a *SELISE Group at a glance* page (key figures, offices, ISO 27001 / ISO 9001 / GDPR) and a closing panel with the SELISE Group AG contact details.

## V5: A4, 8 pages, quadrant layout

![V5 preview](previews/V5-preview.png)

V5 keeps the V4 content and moves to a quadrant grid: each page splits into a half-page photo and two text columns. The seven photos are DEGES project images: A 3/A 4/A 59 Autobahndreieck Heumar (cover), A 49 Ohmtal-Dreieck, A 14 Elbe crossing, A 7 Rader Hochbrücke (three views) and A 7 Tunnel Altona. The *SELISE Group at a glance* page puts the intro and the ISO 27001 / ISO 9001 / GDPR badges side by side, with the four key figures in one row beneath. The page 2 photo is credited to Hajo Dietz in its source file name; check photo credits and usage rights with DEGES before print.

## Source frames in Figma

| Version | Front | Back |
|---|---|---|
| V1 | Brochure 16:9 — Page 3 (refined) `663:1551` | Brochure 16:9 — Page 4 (refined) `663:1562` |
| V2 | Brochure A4 (showcase) — Page 4 `663:1465` | Brochure A4 (showcase) — Page 3 `663:1438` |
| V3 | Brochure A4 — Page 5 `663:1586` | Brochure A4 — Page 6 `663:1603` |
| V4 | Sketch Book, Page 20: `A4 - 8`, `A4 - 10`, `A4 - 11`, `A4 - 12`, `A4 - 13`, `A4 - 14`, `A4 - 15`, `A4 - 16` (8 pages, in that order) | |
| V5 | Sketch Book, Page 20: `01 Cover`, `02 Introduction`, `03 SELISE in Practice`, `04 Planning, Documents, Communication`, `05 Tender, Project Office`, `06 Site, Quality`, `07 Risk, Portfolio`, `08 At a Glance, Contact — option B` (8 pages, in that order) | |

## New Concept V13: A4, 8 pages

![New Concept V13 preview](previews/New-Concept-V13-preview.png)

New Concept V13 is exported from the *New Concept V13* section of the Figma file ([Sketch Book, DEGES page](https://www.figma.com/design/vNBos8Uy0x1Dg1EFaSs1Xu/Sketch-Book?node-id=647-444)): eight A4 pages at 3× (1785 × 2526 px).

| Page | Content |
| --- | --- |
| 1 | Cover: *Planning, Construction and Control*, SELISE × DEGES lockup, A40 Rhine bridge photo |
| 2 | Logistics Planning |
| 3 | Construction Planning & Risk Management |
| 4 | Audits & Inspections |
| 5 | IoT & Business Intelligence |
| 6 | Procurement, Documentation, Communication: the three work streams in rows, SELISE Signature banner |
| 7 | KLAX! Connects the DEGES Knowledge Base: tender management, documents and approvals, public enquiries |
| 8 | SELISE Group at a Glance: certifications, key figures, ten offices with flag-icons flags, contact |

Files: [PDF](New%20Concept_V13/DEGESE-Brochure-New-Concept_V13.pdf) · [HTML](New%20Concept_V13/DEGESE-Brochure-New-Concept_V13.html) · `New-Concept-V13-page-1.jpg` … `New-Concept-V13-page-8.jpg`. The HTML puts each Figma render under a transparent text layer, so the copy stays selectable and searchable. Flags are from [flag-icons](https://flagicons.lipis.dev/) (MIT). Check photo credits and usage rights with DEGES before print.

