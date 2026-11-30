# AI video portfolio

Standalone portfolio site for @victory.mp4 (AI video). Plain HTML, CSS and a little JavaScript, no build step.

## Preview and host

- To preview, open `index.html` in a browser.
- To host it for free, create a new GitHub repo (for example `AI-video-portfolio`), upload every file in this folder, then turn on GitHub Pages (Settings > Pages > Deploy from a branch > main, / root). The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Files

- `index.html`: the whole site (hero, work, services, process, contact)
- `styles.css`: all styling, with a dark theme by default and a light theme toggle
- `script.js`: hero background video, the featured player and playlist, filters, theme toggle and the contact form
- `assets/clips/`: the videos
- `assets/thumbs/`: the video thumbnails

## Add a new video

1. Compress the video (about 720p, a few MB) and put it in `assets/clips/`.
2. Save a thumbnail image (JPG) in `assets/thumbs/`. A frame from the video works.
3. In `index.html`, find the playlist (`<ul class="pl-list">`), copy one `<li>` block and change:
   - `data-clip`: the path to the video, for example `assets/clips/my-video.mp4`
   - `data-cat`: `ugc`, `product` or `podcast` (the filter buttons use this)
   - `data-title`: the title shown on the player and in the list (also repeat it in the `<span class="pl-name">`)
   - `data-kind`: the label shown next to "AI video"
   - `data-thumb` and the `<img src>`: the thumbnail path
   - `data-ar`: `vertical` or `wide`
4. The playlist plays in the order it is written, so put the new video where you want it. The first item plays first.

## Change the hero background video

The full-width video behind your name is `assets/clips/hero-ai-trio.mp4` (computers) and `assets/clips/hero-ai-mobile.mp4` (phones), with matching poster images in `assets/thumbs/`. Replace those files to change it, keeping the same names. Keep each under about 1 MB.

## Add a new category

Add a button in the `filters` group in `index.html` with a new `data-filter` value, then use that value in `data-cat` on the cards.

## Notes

- Videos play from this site, so keep files small. Large files slow the page down and GitHub warns above 50 MB per file.
- The "Send inquiry" form opens the visitor's email app with the message filled in. It does not send by itself.
- The email and LinkedIn written in `index.html` are public once the site is online.
- The brand name in the header (`@victory.mp4` with an AI badge) is in `index.html` near the top, if you want a separate name for the AI side.
