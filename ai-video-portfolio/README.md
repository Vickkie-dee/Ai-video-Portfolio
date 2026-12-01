# AI video portfolio

Standalone portfolio site for @victory.mp4 (AI video). Plain HTML, CSS and a little JavaScript, no build step.

## Preview and host

- To preview, open `index.html` in a browser.
- To host it for free, create a new GitHub repo (for example `AI-video-portfolio`), upload every file in this folder, then turn on GitHub Pages (Settings > Pages > Deploy from a branch > main, / root). The site appears at `https://<your-username>.github.io/<repo-name>/`.

## Files

- `index.html`: the home page (hero, the featured player and playlist, services, process, contact)
- `portfolio.html`: the full portfolio page, with every video, search and filters
- `videos.js`: the list of videos. Both pages read it, so this is the only place to add a video
- `services.js`: the types of AI video in the Services section (edit the text, delete a card, or add one here)
- `styles.css`: all styling, with a dark theme by default and a light theme toggle
- `script.js`: home page: hero background video, the featured player and playlist, the contact form
- `portfolio.js`: portfolio page: the grid, search, filters and the pop-up player
- `common.js`: the light / dark theme button, used on every page
- `assets/clips/`: the videos
- `assets/thumbs/`: the video thumbnails

## Add a new video

1. Compress the video (about 720p, a few MB) and put it in `assets/clips/`.
2. Save a thumbnail image (JPG, about 366 x 650 for a vertical video) in `assets/thumbs/`. A frame from the video works.
3. Open `videos.js`, copy one block `{ ... }` and paste it where you want the video in the list. Change `clip`, `thumb`, `title`, `kind`, `cat` (`ugc`, `product` or `podcast`), `ar` (`vertical` or `wide`), `desc` and `q` (extra search words). The comment at the top of the file explains each one.
4. Both pages update by themselves. The list order is the play order of the home player and the order of the portfolio grid, so the first item plays first.

## Edit the Services section

Open `services.js`. Each block is one card: change the text, delete a block you do not offer, or copy one to add a new type. Give a card a `sample` (the clip path of one of your videos) and it shows a "Watch an example" link that plays that video in the home player. Leave `sample` out and it shows "Ask about this", which jumps to the contact form.

## Change the hero background video

The full-width video behind your name is `assets/clips/hero-ai-trio.mp4` (computers) and `assets/clips/hero-ai-mobile.mp4` (phones), with matching poster images in `assets/thumbs/`. Replace those files to change it, keeping the same names. Keep each under about 1 MB.

## Add a new category

Add a button in the `filters` group in both `index.html` and `portfolio.html` with a new `data-filter` value, then use that value as `cat` in `videos.js`.

## Notes

- Videos play from this site, so keep files small. Large files slow the page down and GitHub warns above 50 MB per file.
- The "Send inquiry" form opens the visitor's email app with the message filled in. It does not send by itself.
- The email and LinkedIn written in `index.html` are public once the site is online.
- The brand name in the header (`@victory.mp4` with an AI badge) is in `index.html` near the top, if you want a separate name for the AI side.
