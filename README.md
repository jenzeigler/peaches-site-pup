# Peaches the site pup

A tiny pixel art version of my dog Peaches that wanders along the bottom of a web page. Visitors can toss him a treat, and he trots over, chomps it, and shows hearts while the treat counter goes up.

The real Peaches is a 90 pound blue pit bull with amber eyes, a white chest blaze, and a serious love of snacks.

**Live demo:** turn on GitHub Pages for this repo and the demo runs at `https://jenzeigler.github.io/peaches-site-pup/`

## What he does

- Wanders back and forth along the bottom of the page
- Fetches treats when you tap **Toss a treat**
- Hops when you tap him, then turns to look at you
- Stops now and then to face you and tilt his head
- Naps after 15 quiet seconds, and wakes up for a tap or a treat
- Goes to bed if a visitor wants him hidden, and the page remembers
- Stays put for visitors who have reduced motion turned on

## How it works

Everything is plain HTML, CSS, and JavaScript in `index.html`. No images, libraries, or build tools.

1. **Sprites as text.** Each frame is a grid of letters, and each letter is a color. A small function paints the grid onto a canvas, and CSS scales it up with `image-rendering: pixelated`.
2. **States.** Peaches is always in one state (idle, walk, look, fetch, eat, hop, or sleep). A `requestAnimationFrame` loop moves him, picks a frame, and switches states.
3. **Head tilt.** The front facing frame is split into a body canvas and a head canvas. The head gets a CSS `rotate()` with its pivot at his neck.
4. **Memory.** The treat count and bedtime choice are saved in `localStorage`, so each visitor has their own count.

## WordPress plugin

The `peaches-site-pup` folder is a WordPress plugin that puts Peaches on every page of a site.

- Floating **Toss a treat** and **Bedtime** buttons
- One shared treat total for all visitors, saved through a small REST endpoint at `/wp-json/peaches/v1/treats`
- `[peaches_treats]` shortcode to show the total, and `[peaches_treat_button]` to add a treat button in a post
- Settings > Peaches to turn him or the buttons off

To install it, zip the `peaches-site-pup` folder, then go to Plugins > Add New Plugin > Upload Plugin in wp-admin.

## Make your own pet

Swap the letter grids in the `F` and `HALF` arrays for your own drawings, and change the colors in `P`. Graph paper and a few photos of your pet help a lot.

## Roadmap

- A setting to choose which pup shows up
- Luna, my other pit bull, as a second pup

## License

GPL-3.0-or-later. See the LICENSE file.
