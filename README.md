# chrislockwood.me

Portfolio site of Chris Lockwood, product designer. Live at https://www.chrislockwood.me.

Hand-coded HTML, CSS and plain JavaScript (no libraries). Images are WebP. No build step: open `index.html` in a browser,
or serve the folder locally:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

- `index.html` – home page: case-study cards, branding work, latest graphic work
- `about.html` – about page
- `events.html`, `gaming.html`, `bing.html`, `tmo.html`, `add-in.html`, `body.html` – case studies
- `css/styles.css` – all site styles
- `js/script.js` – header scroll state and mobile menu (switches CSS classes; the look lives in the "Header states" section of `styles.css`)
- `images/` – project images, logos, icons

The 2016 Bootstrap version of this portfolio lives in this repository's history.

## Adding images

Images are WebP. To add one:

1. Export it at about **twice the width it shows on screen**, capped at 2400 px
   (a full-width case-study image shows at ~1400 px, so export 2400 px wide).
2. Convert it to WebP at quality ~85, for example with
   [Squoosh](https://squoosh.app) or `cwebp -q 85 in.png -o out.webp`.
3. Add it with its pixel size, and lazy-load it unless it's on the first screen:

```html
<img src="images/example.webp" width="2400" height="1350"
     loading="lazy" decoding="async" alt="What the image shows" />
```

`width` and `height` let the browser reserve the space before the image loads,
so the page doesn't jump around. CSS (`img { height: auto; }`) keeps the
proportions when the image is scaled down.

The home-page project images also have a 1200 px version for phones, picked
by the browser through `srcset` and `sizes`.
