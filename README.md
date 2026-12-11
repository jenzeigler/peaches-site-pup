# Peaches and Luna, the site pups

Two tiny pixel art pit bulls who sit in the corner of a web page. Visitors toss them treats, tap them to say hi, and put them to bed, where they curl up asleep in their dog beds.

**Peaches** is a 90 pound blue pit bull with amber eyes and a red collar. He tilts his head at you.
**Luna** is his sweet, sleepy big sister with a white half face, a sunflower collar, and a purple bed. She gives you side eye.

**Live demo:** [jenzeigler.github.io/peaches-site-pup](https://jenzeigler.github.io/peaches-site-pup/)

## What they do

- Sit facing you, blinking, with head tilts (Peaches) and side eye (Luna)
- Catch treats together when you tap **Treats!**, then say thanks
- Hop and say hi when you tap them
- Curl up in their beds at **Bedtime**, snoring with floating 💤
- Nap on their own when the page is quiet
- Stay calm for visitors who have reduced motion turned on

## WordPress plugin

The `peaches-site-pup` folder is a WordPress plugin that puts the pups on every page of a site.

**Install:** zip the `peaches-site-pup` folder, then in wp-admin go to **Plugins > Add New Plugin > Upload Plugin**.

**Make them your dogs:** go to **Settings > Peaches** to choose one or two dogs. For each dog you can set:

| Setting | Options |
| --- | --- |
| Name | Any name, up to 30 characters |
| Face | Solid coat that tilts its head, or white face with an eye patch that gives side eye |
| Size | Big or small |
| Colors | Coat, eye, collar, and bed |

It also includes:

- Floating **Treats!** and **Bedtime** buttons, which you can turn off
- One shared treat total for all visitors, saved through a small REST endpoint at `/wp-json/peaches/v1/treats`
- `[peaches_treats]` shortcode to show the total, and `[peaches_treat_button]` to add a treat button in a post

## Use it without WordPress

Copy `peaches-site-pup/assets/pet.css` and `pet.js` into your site, then describe your dogs before loading the script:

```html
<link rel="stylesheet" href="pet.css">
<script>
  window.PeachesPup = {
    dock: true,
    dogs: [
      { name: 'Biscuit', style: 'patched', size: 'big', coat: '#c08040', eye: '#2a7a3a', collar: '#2f6fd6', bed: '#3aa37a' }
    ]
  };
</script>
<script src="pet.js" defer></script>
```

`style` is `solid` or `patched`, and `size` is `big` or `small`. Without a server, treats are counted in each visitor's browser.

## How it works

Everything is plain JavaScript and CSS. No images, libraries, or build tools.

1. **Sprites as text.** Each frame is a grid of letters, and each letter is a color. A small function paints the grid onto a canvas, and CSS scales it up with `image-rendering: pixelated`.
2. **Colors from one choice.** Each dog's outline, highlight, and shadow colors are mixed from its coat color, so one color picker recolors the whole dog.
3. **States.** Each pup is sitting, eating, or sleeping, and a `requestAnimationFrame` loop handles blinks, head tilts, side eye, and snores.
4. **Head tilts.** The head is drawn on its own canvas on top of the body and rotated with CSS, pivoting at the neck.

## License

GPL-3.0-or-later. See the LICENSE file.
