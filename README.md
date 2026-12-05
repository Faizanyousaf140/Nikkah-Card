# Nikkah invitation

A mobile-first digital Nikkah invitation for Muhammad Abdullah and Javeria Shakeel. The envelope and **Scroll to the invitation** both jump to the first paper-style section. Guests can scratch the gold panel with a finger or mouse to uncover the date. The date is available to keyboard users and on the printed sheet. The second section contains the schedule, location, and family closing. All events are readable and the rose highlights each one as guests scroll.

The short paper-opening sound plays once on arrival where the browser permits audio autoplay. When a browser requires interaction, a tap, scratch gesture, mouse press, or key press can start it.

## Run locally

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` and `npm start` to preview the production build.

## Edit the invitation

All guest-facing invitation details are in [`invitation.ts`](invitation.ts). The website and link preview read from this file.

- `ceremony.date` accepts `YYYY-MM-DD`. The current **25 December 2026** date uses 2026 as the sample year. The weekday is calculated from the date.
- `ceremony.address` contains the supplied sample locality, **Divince Enclave, FSD**. Confirm the official spelling and complete address before sharing. For a multiline address, put `\n` between lines in the string.
- Fill in `ceremony.time` for Nikkah and edit the Dinner and Rukhsati `time` values in the `schedule` array. Add or reorder entries in the same array. Use `null` for pending times and venue details.
- Fill in `ceremony.venueName` when confirmed. Paste the verified Google Maps share URL in `ceremony.mapsUrl` to activate **View on Maps**.
- The [two-sheet sample PDF](exports/nikkah-invitation-sample.pdf) shows the current sample details. After editing, open the browser’s print dialog and select **Save as PDF** for a fresh copy. Use A4 portrait, enable background graphics, and turn off the browser’s headers and footers.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

## Vercel deployment

After confirming the ceremony details and authorizing publication, import a Git repository containing this project into Vercel. Set its root directory to this project folder and use the **Next.js** framework preset. If you have a custom public URL, set `INVITATION_URL` to its full HTTPS origin. Vercel supplies the hostname automatically otherwise. Open the deployed invitation and its `/opengraph-image` URL before sharing. [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Artwork

The floral corner artwork was made with the built-in ImageGen tool. [`rose-corner.webp`](public/art/rose-corner.webp) is the transparent web asset, [`rose-social.png`](public/art/rose-social.png) is the smaller rendition used for the share preview, and [`icon.png`](app/icon.png) is a crop of the main rose.

The welcome photography was made with the built-in ImageGen tool and saved as [`welcome-ivory.webp`](public/art/welcome-ivory.webp) and [`welcome-ivory-mobile.webp`](public/art/welcome-ivory-mobile.webp).

<details>
<summary>Welcome photography prompt</summary>

Create an original photorealistic fine-art editorial backdrop for a light, airy luxury Pakistani Muslim wedding stationery website welcome. Wide landscape photograph with a front-on flat-lay feel, warm luminous ivory cotton rag invitation paper occupying the whole image, subtly fibrous paper grain and a few softly shadowed folds of champagne-ivory organza, a sparse cluster of pale blush garden roses with delicate muted olive greenery touching the upper left corner and a second sparse spray touching the lower right. Refined soft golden morning daylight, rich paper texture, pale rose / cream / warm biscuit palette that stays light across the entire composition, soft shadows, restrained premium wedding stationery editorial art direction. The middle two thirds should be quiet warm off-white negative space suitable for deep wine-colored live type and a separate ivory envelope, with the main rose branches intentionally confined to opposite outer corners. Let a few tiny blush petals and leaves be visible in the left central third so a narrow portrait crop can still show a hint of flowers. No people, no writing, no text, no logos, no numbers, no envelope, no wax seal, no graphic frame, no hard shadows, no dark backdrop.

</details>

<details>
<summary>ImageGen prompt</summary>

Create one isolated transparent PNG botanical corner ornament for a luxury Pakistani Muslim Nikkah invitation. A delicate antique botanical engraving with subtle watercolor washes, seen flat-on like fine stationery artwork. A small fully open dusty burgundy damask rose anchors the TOP LEFT corner, with two pale dusty blush rosebuds, restrained muted olive leaves, and fine antique champagne-gold stems and little tendrils that sweep outward in an elegant L shape along the top edge toward the right and along the left edge downward. Open, airy, precise, asymmetrical arrangement, with individual engraved petal and leaf lines and a gracefully curling silhouette. Concentrate the flowers in the upper left third, taper the fine stems along the top and left, and leave the center and lower right truly empty and transparent for live text. Place the entire artwork a little inside the top and left edges so no part is clipped. The artwork will be used small as a corner flourish on warm ivory paper and should retain its silhouette and shape. Square canvas, genuine clear alpha background. No text, no letters, no monograms, no border, no frame, no religious symbols, no envelope, no shadows, and no paper backdrop.

</details>
