# Kenneth App homepage

Static GitHub Pages homepage for https://gkimmulti-ui.github.io/.

## Update the homepage

- App descriptions, localized copy, store links and screenshot metadata: `data/apps.json`
- Featured hero order and screenshot selection: `data/hero.json`
- Website text in Korean, English, Japanese, Chinese, Russian and Filipino: `data/translations.json`
- Layout: `src/index.template.html`
- Styles and interactions: `assets/home.css`, `assets/home.js`
- Current official screenshot URLs and per-store verification dates: `data/store-sources.json`

Run `node scripts/build.cjs` after changing the template or data. Commit the generated `index.html` and `assets/catalog.js` together with source changes. No third-party runtime packages are needed. The initial Korean catalog is rendered in the HTML, so descriptions, image links and store links remain available without JavaScript.

Cached screenshots have a small WebP thumbnail and a larger WebP for the image viewer. Newly localized screenshots use the verified source Google Play image CDN URL (w400 thumbnail / w1000 viewer), preserving exact original artwork without duplicating media. The screenshot artwork is taken from the official Google Play listings; the 마음장부, 로또, and Light Wall galleries also include iPhone screenshots from their App Store listings. Original image URLs and platform labels are recorded in the source manifest. Website language selection uses the verified official Play screenshot set for the selected locale, falls back only to a verified English set, and displays an unavailable message if neither is available. It never translates screenshot artwork or silently uses Korean as an English fallback. Existing App Store screenshot files remain archived in base metadata and are not mixed into the localized Google Play gallery.

Existing policy pages, search verification files, `app-ads.txt` and app-specific pages remain at their original paths.

The self-hosted `Kenneth UI` font is a renamed, character-subset version of Pretendard 1.3.9 (https://github.com/orioncactus/pretendard). Its SIL Open Font License is included in `assets/fonts/OFL.txt`. Additional characters fall back to the device's fonts.

## Previous upstream sync

The previous hourly sync replaced `index.html` and the entire `images/` directory from `KennethApp`. Scheduled overwrite is now disabled so it cannot erase this redesign. The old manual workflow is retained with an explicit, default-off `confirm_overwrite` input. Running it replaces the homepage with the old upstream source; use only for an intentional restore.

The catalog currently contains 41 apps in 12 site languages. In the October 18, 2026 catalog snapshot there were 17 apps. SaveCity, HowLong?, Star Stock and Deep Dig were added on 2026-10-18, with localized descriptions, official screenshots and Google Play QR codes. All existing Google Play and App Store galleries were compared against their current listings. Identical phone/tablet screenshots are shown only once. The changed galleries are Holy Ground (Google Play), 마음장부 and 로또 (App Store).

마음장부, 로또, and Light Wall have verified App Store links. As of 2026-10-18, 로또 is listed in the US App Store but its Korean listing returns 404; its button and QR use the verified US link and the card explains regional availability. Light Wall is listed as LightWal on the App Store; its description distinguishes the Android lock screen from the iPhone widget app.

To check all catalog screenshots again, install the authoring-only dependencies and run:

```sh
python -m pip install 'google-play-scraper==1.2.7' Pillow
python scripts/refresh-store-screenshots.py
node scripts/build.cjs
```

The refresh preserves images with unchanged source URLs, downloads new images under dated filenames, removes repeated device-gallery entries, and updates the source manifest. An unavailable listing stops the refresh for review. Existing standalone policy pages are not rewritten. Rebuild the subset font when adding new text that needs additional characters.

## Store badges and QR codes

Each app has a download section with official localized Google Play / App Store badge images, a scannable QR code, and a QR image download link. Apps without an App Store URL display a localized “Coming soon” panel. They do not show an active App Store download badge or QR code.

Badge originals are stored in `assets/store-badges/`; their official source URLs are recorded in `data/store-badges.json`. Their proportions and artwork are preserved. QR codes are local PNGs in `assets/store-qr/`, with exact destination URLs in `data/store-qr.json`. There is no third-party QR service, redirect, or tracking dependency.

When adding or changing a store URL, run:

```sh
python -m pip install 'qrcode[pil]==8.2'
python scripts/generate-store-qr.py
node scripts/build.cjs
```

Commit the QR images and manifest with the generated homepage. The build rejects missing or stale QR codes. To mark an App Store release, set `appStoreUrl` in `data/apps.json` and regenerate; the active badge and QR replace the upcoming panel automatically. All download links and QR images work without JavaScript.

## Public app catalog contract

The build also generates [public-app-catalog.json](https://gkimmulti-ui.github.io/data/public-app-catalog.json) from the same public source used for the homepage. Version 1 exposes only app names, exact public store identifiers and URLs, and Korean detail URLs. A store status of listed means the catalog contains that store's public listing URL; not_listed means no public link is recorded here and does not imply a region-wide or future release status. Do not add private deployment, analytics, workflow or credential data. Regenerate with the standard build before committing.

## Hero screenshot collection

The top gallery shows one verified store screenshot per app with an available selected-language or English gallery. Apps without verified language artwork remain in the full catalog and show a localized unavailable notice. `data/hero.json` prioritizes new releases and updated galleries, with a zero-based screenshot index within the selected platform. The remaining apps are appended automatically using their first screenshot. Both static HTML and browser rendering read the same catalog metadata, so screenshot refreshes also update the hero. The build falls back to the first verified image if a featured index is missing and omits apps without verified artwork from the hero only.

The gallery supports native touch scrolling, previous/next buttons, arrow keys, and a pause/play control. It advances every five seconds while visible, pauses on hover, and stops after keyboard focus or manual navigation. Reduced-motion preferences start it paused. App links restore filtered-out cards before navigating. All 17 screenshots and links also work without JavaScript.

## Search visibility (2026-10-26)

`node scripts/build.cjs` now builds 108 static content pages: six catalog homepages and 17 app detail pages in each language. Korean lives at `/`, other languages at `/en/`, `/ja/`, `/zh/`, `/ru/`, `/fil/`; app URLs append `apps/<slug>/`. All descriptions, screenshots, store badges, QR codes and language links are present without JavaScript. Legacy `?lang=` links navigate to the corresponding static URL. URL language always takes precedence over browser settings.

The build generates unique titles/descriptions, self-canonical URLs, reciprocal hreflang links (ISO 639-1 `tl` for Filipino), Organization/WebSite/CollectionPage/MobileApplication/BreadcrumbList metadata, `sitemap.xml` with screenshot URLs, and a Korean `feed.xml`. It preserves the existing app privacy/terms documents and search-engine verification files. App ratings, current prices and download counts are not invented for structured data. Schema describes the content; eligibility for enhanced search results is not promised.

`data/page-manifest.json` records page content hashes and meaningful change dates. Unchanged rebuilds preserve `lastmod`; changed pages get the current date in Asia/Seoul. `BUILD_DATE=YYYY-MM-DD node scripts/build.cjs` can pin the date for a deliberate release. Commit the generated pages and manifest with the sources. The validation command is `python scripts/check-seo.py` (Python standard library only).

Google and Naver can discover the sitemap through `robots.txt`. For owner-account monitoring, submit `https://gkimmulti-ui.github.io/sitemap.xml` to Google Search Console and Naver Search Advisor; `https://gkimmulti-ui.github.io/feed.xml` is available for Naver RSS submission. Verification files being present does not prove the accounts are currently verified or that submission has occurred. Use Google URL Inspection to request indexing of the homepage and key app pages. Search engines decide whether and when to index/rank content.

Naver IndexNow publication notifications use the **public** ownership key in `data/search-config.json` and the matching root `.txt` file. After GitHub Pages finishes publishing, preview only changed content URLs, then submit them:

```sh
python scripts/notify-indexnow.py --since <commit-before-update>
python scripts/notify-indexnow.py --since <commit-before-update> --submit
```

The script verifies the live ownership file and sitemap before sending. HTTP 200 means the notification was received; 202 means key validation is pending. Neither means the URLs are indexed. IndexNow does not submit URLs to Google. Do not repeatedly send unchanged pages or use Google's deprecated sitemap ping endpoint.

Official guidance: [Google multilingual pages](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google recrawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [Naver sitemap/RSS](https://searchadvisor.naver.com/guide/request-feed), [Naver IndexNow](https://searchadvisor.naver.com/guide/indexnow-request).


## Global catalog update — 2026-10-30

The catalog now contains 23 apps. LEVEL DAY, Little Heroes, Moonmori: Night Market, Pocket Dino, Pocket Jesus and RateShift are included with official Google Play titles, icons, screenshots and download QR codes. All 23 Google Play listings and the existing three App Store galleries were refreshed. HowLong, Star Stock and SnapLog have changed screenshot galleries.

There are 12 static website languages: Korean, English, Japanese, Simplified Chinese, Russian, Filipino, Hindi, Spanish, Brazilian Portuguese, French, German and Indonesian. This produces 288 indexable pages. The language menu also offers additional languages through an explicitly labeled external Google Translate service, including Bengali, Tamil, Telugu and Marathi. These external translations are not local indexed pages, and neither website translation nor a store listing guarantees app-language or country availability. No automatic external translation request runs on page load.

Language definitions live in data/languages.json. Authored UI and concise app descriptions are in data/global-ui.tsv and data/global-app-copy.tsv. Keep each tab-separated row aligned with hi, es, pt, fr, de, id. New-release descriptions for the original six languages live in data/release-copy.tsv. Official long descriptions are displayed only for the available matching locale; public personal contact footers are excluded in favor of the requested Kenneth App contact details.

Build: node scripts/apply-global-copy.cjs, then node scripts/build.cjs. Validate: python scripts/check-seo.py and node scripts/check-global.cjs. The validation checks language completeness, generated content, all internal links/assets, canonical/hreflang, structured data, sitemap/RSS and actual language navigation. Extra languages reuse the official English store badges rather than fabricating artwork.

The manual Refresh and verify homepage catalog workflow refreshes the official stores, rebuilds and validates before committing. It has no recurring schedule. The old upstream-overwrite workflow remains disabled by default. Privacy-policy pages, search-verification files and app-ads.txt retain their original paths and content.

## New releases — 2026-11-09

Pocket Santa, Luma Scape and Ttirang are now included in the catalog and featured first. Their Google Play listings were verified directly, including official localized titles, descriptions, icons and 14 distinct screenshots. Download badges and local QR codes point to the published Android listings; no unverified iOS release is claimed. Existing 23 app records and policy pages are preserved.

The site now contains 26 apps across 12 languages: 324 indexable catalog/detail pages. The new app pages include unique metadata, self-canonical and reciprocal hreflang links, MobileApplication and breadcrumb structured data, and sitemap/RSS entries. Existing crawler and ownership verification files are unchanged. Search indexing and ranking remain controlled by search engines.

## Web portfolio

The homepage's `#portfolio` section lists public web projects separately from the mobile app catalog. Project URLs, image keys, captions, and descriptions for all homepage languages live in `data/web-portfolio.json`; compressed screenshots live in `images/portfolio/`. Update these inputs and run `node scripts/build.cjs`.

Keep the internal dashboard address out of public HTML, scripts, and images. Its card shows only a vetted screenshot with private details removed; no dashboard permissions are controlled by this website.

## Locale screenshot verification

The official Play storefront URLs for each of the 41 apps and 12 site locales, deduplicated source image sets, and text/visual review decisions are recorded in `data/screenshot-locales.json`. `data/apps.json` contains only the verified gallery selections under `localizedScreenshots`; local images are reused by exact source URL. For future refreshes, compare the official locale sets (a different storefront query may return the same default images), verify sample text and any mixed-language artwork, and update both the audit and approved selections together before rebuilding. A base artwork refresh does not establish English or other locale availability. Run `node scripts/check-screenshot-locales.cjs` before publishing. Other website languages translated through Google Translate use the English page and never relabel screenshots.

## New public releases — 2026-12-04

Seven Android apps (Meowbini, Robipip, Drakumi, Sylvomi, Whalopip, Zodimi and Halopip) were verified on public Google Play storefronts and added without changing the previous 34 app mappings. Their public version is 1.1.2; December 4 is the first public verification date, corroborated by the first-public-release notes. Boopiri remains in the upcoming section while its public listing returns 404. The 41-app catalog has 504 static homepage/detail pages in 12 languages; official screenshots are shown only in verified artwork languages, with explicitly labelled English fallback where appropriate. No iOS release is claimed.

### Public release handoff

Confirm public availability for the exact app and platform before changing the site; closed testing, TestFlight and review acceptance are not public release. Save the public catalog entry, existing real screenshots, official storefront URL and matching QR first. Then add one verified slug/platform entry to `data/upcoming-release-history.json` (Play is the default; use `appstore` for iOS). Put the approved original screenshot URLs or paths in `screenshots` when they are not already in the matching public catalog gallery. A single build regenerates the upcoming release history and the newest-release panel in all homepage languages, with the corresponding screenshots and direct store links. Store publication is independent of this website.


### Verified first-release homepage checklist
For every official first release, record the verified release date (and actual publication timestamp if known) independently of the storefront metadata date. Include localized original screenshot assets or disclose the English fallback; update catalog, release history, upcoming status and support notice. The home page automatically promotes recent initial releases ahead of unrelated update versions in the default three News items and prioritizes newest released apps in the carousel without dropping prior screenshots. Before reporting a deployment complete, use the actual deployed page (official domain and mirror) to confirm the three default News entries, unaltered recent-two-day count/all-news expansion, first carousel screenshot loaded, new app card and gallery, across all 12 languages and desktop/mobile. Preserve all existing apps and avoid duplicate notices or release alerts.
