# News StyList (EXT:newsstylist)

List view layouts for [EXT:news](https://extensions.typo3.org/extension/news), configurable directly in the news plugin.

* 5 classic layouts: **default**, **cards**, **carousel**, **carousel big text**, **newsletter plain output**
* 5 modern, CSS-only layouts: **magazine**, **overlay cards**, **bento grid**, **timeline**, **press list**
* optional **Swiper 14** slider for the classic layouts (responsive, fade, flip, coverflow, free scroll)
* modern look for the classic layouts and the slider: rounded cards with soft shadows and hover effects, gradient carousels, round arrow buttons, pill bullets and an autoplay progress line
* cropped preview images (3:2, 16:9, 4:3, 1:1 or original) so that all news in a list or slider have the same height
* display options: image, headline, teaser, date, author, categories, tags, icons, more link…

| | |
|---|---|
| TYPO3 | 12.4 LTS, 13.4 LTS, 14.3 |
| EXT:news | 13.x, 14.x |
| PHP | 8.1 – 8.5 |
| Bootstrap Package | 15.x, 16.x |

## Installation

```bash
composer require specialistaweb/newsstylist
```

Then include the configuration:

* **TYPO3 13/14 with site sets:** add the set *News StyList* (`Specialistaweb/newsstylist`) to your site.
* **TypoScript records (TYPO3 12–14):** include the static template *News StyList* after the one of EXT:news.

## Usage

Open a news plugin (*List*, *Sticky list* or *Selected list*): the tabs **News StyList** and **Swiper slider**
contain all options. Default values can be set in the constant editor (`plugin.tx_newsstylist.settings`).

### Modern layouts

| Layout | Description |
|---|---|
| `magazine` | first news large, the others listed beside it with a small thumbnail |
| `overlay` | cards with the title on the image; teaser on hover. *Items per row* (1–6) is respected: max 4 below 1200 px, max 2 below 992 px, 1 below 576 px |
| `bento` | grid of tiles of different sizes, the first news is featured |
| `timeline` | vertical line with the dates, items alternating left and right |
| `press` | text only list with large date, ideal for press releases |

They are pure CSS (grid, `:has()`, `color-mix()`), the whole card is clickable, they respect
`prefers-reduced-motion` and take the accent colour from `--bs-primary`. You can adapt them with CSS custom properties:

```css
.nsl { --nsl-accent: #c2185b; --nsl-radius: 8px; --nsl-gap: 32px; }
```

The Swiper slider is ignored for the modern layouts.

### Look of the classic layouts

The classic layouts and the slider use a modern skin (class `ns-modern`, source `Resources/Public/Scss/Theme/_modern-skin.scss`).
It takes the accent colour from `--bs-primary` and can be adapted with CSS custom properties:

```css
.ns-modern { --ns-accent: #c2185b; --ns-radius: 8px; --ns-shadow: none; }
```

The newsletter layout keeps its plain output.

### Image aspect ratio

In the default and card layouts the preview image is cropped by TYPO3 to the ratio chosen in the plugin
(*Image aspect ratio*, default 3:2; constant `layout.imageRatio`). Portrait and landscape photos then have the
same height, the cards of a slider are equally high and the *more* button is always at the bottom.
Choose *Original* to keep the previous behaviour.

### Assets

CSS and JavaScript are added with `f:asset` **only on pages that contain a news list**:

* `Css/newsstylist.min.css` (all layouts, ~16 kB)
* `Css/swiper-bundle.min.css`, `JavaScript/swiper-bundle.min.js` and `JavaScript/newsstylist.min.js` only when the slider is enabled.
  The Swiper files are a custom build of Swiper 14.4.0 with only the modules used by the extension
  (navigation, pagination, a11y, autoplay, keyboard, mousewheel, free mode, fade, flip and coverflow effects).

There are no inline scripts: the slider is configured with `data-ns-*` attributes (Content Security Policy friendly).
The SCSS sources of the classic layouts are in `Resources/Public/Scss/Theme/`.

### Templates

The extension registers its templates and partials with key **150**:

```typoscript
plugin.tx_news.view.templateRootPaths.150 = EXT:newsstylist/Resources/Private/Templates/Styles/Twb/Templates/
plugin.tx_news.view.partialRootPaths.150 = EXT:newsstylist/Resources/Private/Templates/Styles/Twb/Partials/
```

Only `News/List.html` and `News/SelectedList.html` are overridden; the detail view of EXT:news is untouched.
To customise them, copy the files to your site package and register them with a higher key.

## Changelog

### 14.1.0
* New layouts: magazine, overlay cards, bento grid, timeline, press list
* Compatible with TYPO3 12.4, 13.4 and 14.3 and EXT:news 13/14
* FlexForm sheets added by one event listener only (the old hook and the duplicate listener were removed); FlexForm items fixed
* Template paths registered with key 150 instead of overwriting the whole `templateRootPaths` value
* The detail template is no longer overridden
* Swiper updated from 6.5.6 to 14.4.0 (fixes CVE-2026-27212), custom build with the needed modules only
* New modern look of the classic layouts (default, card, carousel, carousel big text) and of the slider controls; autoplay progress line; text animation of the active carousel slide (disabled with `prefers-reduced-motion`)
* New option *Image aspect ratio*: preview images of the default and card layouts are cropped, slides have the same height
* Assets loaded only where needed, minified; Swiper initialised by an external script instead of inline JavaScript per plugin
* Fixed the controls position option in the selected list view
* `datetime` attributes in ISO 8601, `https://schema.org`, no HTML comments in the frontend
* Newsletter layout: absolute links through EXT:news (no more `lib.currentdomain` with `http://`)
* Removed the `_LOCAL_LANG` overrides of the pagination labels and the unused `lib.getFileUid`
* Accessible slider buttons, icons hidden from screen readers, lazy loaded images
* composer.json: TYPO3/PHP requirements, no `minimum-stability: dev`
* All backend labels, including the select options, in language files; Italian translations in separate `it.*.xlf` files

## License

GPL-2.0-or-later. Swiper 14.4.0 © Vladimir Kharlampidi, MIT License.

## Author

Giulia Tuveri – [Specialistaweb](https://www.specialistaweb.it)
