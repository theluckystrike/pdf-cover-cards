# PDF Cover Cards

PDF Cover Cards shows a PDF page on a Bases card. Keep one note for each document, with a PDF link. The plugin draws page 1 as its cover. Pick another page with `#page=N`.

It uses core Bases to select, filter and sort notes, and the PDF reader of Obsidian to draw pages.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/pdf-cover-cards.gif" alt="A library base shown as cards with PDF covers, then the PDF files as cards, then papers cropped to the top half" width="720">

Pro costs [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) for lifetime access across all 278+ NoteMods plugins, or [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime) on GitHub Sponsors.

## Quick start

Link a PDF of your vault in a note:

```markdown
Source: [[Report.pdf]]
```

Create a base, or open one. Select the view menu in the base toolbar and add a view of the type "PDF covers". The plugin draws page 1 as its cover.

## Features

### Page 1 of the linked PDF on each card

Choose a property that links to the PDF, for example `pdf: "[[Field Guide to Mosses.pdf]]"`. Each card shows page 1 of that file, the note name, the properties of the view and the page count. Click a card to open the note. Ctrl-click (Cmd-click on macOS) opens it in a new tab.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/shelf.png" alt="Twelve cards with drawn book, manual and paper covers, each with author and year" width="720">

<details><summary>How the plugin finds the PDF and the page</summary>

The order: a PDF file in the base is its own cover, then the PDF property of the view (one link or a list), then the first PDF that the note links to or embeds.

Add `#page=N` to a link to show another page, for example `[[Manual.pdf#page=3]]`.

</details>

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/link-fallback.png" alt="A note that embeds its PDF in the text, next to the base where that note has the PDF as its cover" width="720">

### Open the PDF at the cover page

Each card with a PDF has an "Open at page N" button that opens the PDF at the page that the card shows. Ctrl-click (Cmd-click on macOS) the button to open the PDF in a new tab.

Use the "Copy link" button beside it, or press `c` on a focused PDF card, to copy a `[[File.pdf#page=N]]` wikilink for the page currently displayed. Run the command "Copy all PDF page links in this view" to copy a Markdown bullet list for every PDF card in the view.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/open-at-page.png" alt="Library cards, each with an Open at page 1 button under the author and the year" width="720">

### Browse PDF pages on a card

Use "Previous page" or "Next page" to preview another page. The open button follows the preview. Controls appear on drawn PDFs with two or more pages and stop at the first and last pages.

Browsing changes no file. A refresh restores the page from the link.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/page-browsing.png" alt="A PDF card on page 2 with controls for the previous and next pages" width="720">

### Turn pages with the scroll wheel

Turn on the view option "Turn pages with the scroll wheel", then scroll sideways on a cover or use Shift and the wheel. One scroll gesture turns one page. Pause for a moment to turn the next page. A vertical scroll scrolls the base.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/wheel-pages.png" alt="A PDF card on page 3 after two swipes" width="720">

### PDF files as cards

A base can select the PDF files themselves, for example with the filter `file.ext == "pdf"`. Then each PDF is a card with its own cover.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/pdf-files.png" alt="A base of twelve PDF files, each drawn as its own card" width="720">

### Images on cards without a PDF

A card without a PDF shows an image: the entry itself when it is an image, then an image in the PDF property, then the first image that the note links to or embeds (with the link option on). PNG, JPG, GIF, WebP, AVIF, BMP and SVG files work. A PDF always wins. Image covers do not use the 30 free covers.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/image-covers.png" alt="A shelf of scans with three PDF covers, a photo of a notebook, a postcard image and one note without a file" width="720">

### Embeds and live update

Embed the layout in any note with `![[Library.base#Shelf]]`. When a PDF changes, its cover draws again.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/embedded.png" alt="The card layout embedded in a reading list note" width="720">

### Cover crop (Pro)

Show only the top half or the top third of the page or image. Then the title and abstract of a paper or report are large enough to read on the card.

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/crop.png" alt="Two papers with covers cropped to the top half, so the title and abstract are readable" width="720">

### Contact sheet export (Pro)

Export the drawn covers of the view, image covers too, to a PNG image with the note names. More than about 150 covers go on more than one image. The images go into the folder for new files. Use the button above the cards or the command "Export the covers of this view as a contact sheet".

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/contact-sheet.png" alt="An exported PNG with twelve covers in a grid and the titles under them" width="720">

## Install

1. Open "Settings → Community plugins" and turn off restricted mode.
2. Select "Browse", search for "PDF Cover Cards", then select "Install" and "Enable".
3. Make sure that the core plugin "Bases" is on ("Settings → Core plugins").

## Usage

1. Create a base, or open one. Set its filters so that it selects your document notes, for example a folder or a tag.
2. Select the view menu in the base toolbar and add a view of the type "PDF covers".
3. Open the view options. In "PDF property", choose the property that holds the link to the PDF.
4. Use "Properties" in the base toolbar to choose the properties that show under the title.

## Pro

The free version draws the first 30 PDF covers in a view. Image covers, `#page=N`, embeds and live updates are free.

Pro draws PDF covers on every card, crops covers to the top, saves unlimited drawn covers so large bases open fast (including the "Cache all covers in this view" command), and exports PNG contact sheets. Follow these steps to activate Pro.

1. Sponsor through GitHub Sponsors for [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=pdf-cover-cards) or [$9 a month](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690564&frequency=recurring&metadata_source=pdf-cover-cards). A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply.
2. In Obsidian, open the settings of PDF Cover Cards and select "Sign in with GitHub".
3. The plugin copies a code and opens github.com/login/device. Paste the code there and approve.

The status line then shows your GitHub login and the tier.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

Bases saves the view options with each view in the base file.

| Option | What it does |
| --- | --- |
| PDF property | The property that links to the PDF. It can hold one link or a list. |
| Use the first PDF link in the note | When the property gives no PDF, use the first PDF that the note links to or embeds. On by default. |
| Show images when there is no PDF | Shows an image on a card without a PDF. On by default. |
| Card width | From 120 to 400 pixels. |
| Show properties | Shows the properties of the view under the title. |
| Turn pages with the scroll wheel | Off by default. |
| Cover crop (Pro) | Whole page, top half or top third. |

<img src="https://raw.githubusercontent.com/theluckystrike/pdf-cover-cards/HEAD/docs/settings.png" alt="The plugin settings with the Pro section, cover sharpness, parallel drawing and saved covers" width="720">

The plugin settings tab has the Pro section and these settings.

- "Cover sharpness" is from 1 (fastest) to 3. The default, 2, is sharp on high-density screens.
- "PDFs drawn at the same time" is from 1 to 4, default 2.
- "Save drawn covers (Pro)" keeps PDF covers in the plugin folder. On by default.
- "Clear saved covers" deletes them.

## FAQ

### Does PDF Cover Cards change my notes or my PDFs?

No. It only reads them. The contact sheet export makes new PNG files. Saved covers go into the plugin folder.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across all 278+ NoteMods plugins. After 150 licenses sold, the founding tier is closed. Choose [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) to own all 278+ NoteMods plugins forever (next tier $49, final $79), or choose [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime) for access to all 278+ plugins plus every new Bases and MCP release.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | Pay once, own all 278+ NoteMods plugins forever |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All 278+ plugins plus every new Bases and MCP release |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=pdf-cover-cards&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, PDF Cover Cards makes no network requests. Sign in uses the GitHub device flow. PDF Cover Cards sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, PDF Cover Cards sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Plugin page: [pdf-cover-cards](https://notemods.com/plugins/pdf-cover-cards/).

Report bugs and feature requests in this repository's GitHub issues.

## 30-second workflow quickstart

1. Enable PDF Cover Cards under Community plugins and make sure the core Bases plugin is turned on.
2. Open or create a base containing PDF files or notes linked to PDFs (such as `[[Report.pdf]]` or `[[Manual.pdf#page=3]]`), then add a "PDF covers" view from the base toolbar view menu.
3. Click any card to open its note, select "Open at page N" to jump directly to that PDF page, or use "Previous page" and "Next page" to preview pages right on the card.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a custom Obsidian plugin or tailored vault workflow, check [NoteMods Custom](https://notemods.com/custom/) for a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For existing plugins across your vault, [NoteMods Pro](https://notemods.com/pro/) unlocks all 278+ NoteMods plugins for $9/mo monthly or $29 lifetime.
