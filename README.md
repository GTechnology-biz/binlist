# Binlist

[Open Binlist](https://gtechnology-biz.github.io/binlist/) in Safari on your iPhone.

Binlist makes printable QR labels for storage bins. Each QR code contains the bin number, name, and list in plain text. Anyone with a text-capable QR reader can read it offline. Do not put sensitive information on the label.

## Install on iPhone

1. In Safari, tap **Share → Add to Home Screen**. If prompted, enable **Open as Web App**, then tap **Add**.
2. Open Binlist from the Home Screen while online. Check **Settings** for **Offline copy ready** before going offline.
3. Add your bins in the installed app. Safari and the installed app can have separate local storage.

## Make labels

- Enter one item per line. Each label holds up to 660 UTF-8 bytes, including the heading.
- Choose **Print sheet** to select quantities and create a PDF. Print at actual size on US Letter paper for ten 4 × 2 inch labels arranged in two columns and five rows.
- Reprint after edits. A physical code always contains the list from when it was generated.

## Data and backups

The app stores bins locally and has no inventory server. Save a backup to Files from **Settings** before changing devices, removing the app, or clearing website data. Restoring replaces the current inventory. Keep exported files private.

## Maintenance

The repository root is a static GitHub Pages site. All app code is bundled in `index.html`. Change the cache version in `sw.js` when updating the app. See [third-party licenses](licenses.txt).
