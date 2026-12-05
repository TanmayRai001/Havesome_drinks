# Havesome

[![Browser checks](https://github.com/TanmayRai001/Havesome_drinks/actions/workflows/test.yml/badge.svg)](https://github.com/TanmayRai001/Havesome_drinks/actions/workflows/test.yml)

**Six drinks, six worlds.** An animated drink-brand website written in plain HTML, CSS and JavaScript. No framework, no build step, no JavaScript libraries.

### [Try it live](https://tanmayrai001.github.io/Havesome_drinks/)

![Switching between the six Havesome drinks](docs/demo.webp)

## What it does

- **A world for every drink.** Matcha, caramel, strawberry, mango, berry and mocha each bring their own colours, giant headline word and floating ingredients.
- **Animated switching.** The new colour opens as a growing circle, the old ingredients scatter and the new word climbs in letter by letter. Use the arrows, thumbnails, keyboard or drag.
- **Make it yours.** Size, milk, ice or texture, sweetness and extras, with the price in rupees updating as you choose.
- **A working bag.** Add drinks, remove them and see the total. It is still there after a reload.
- **A menu you can filter** by Coffee, Creamy or Fruity, with cards that tilt under the pointer.
- **A logo that draws itself.** The arrow runs through the word on load, hover and tap, and takes on the shade of the current drink.
- **Works on phones**, and calms its motion when the system asks for reduced motion.

It is a demo shop: checkout and the newsletter form are not connected to anything, and nothing you type is sent anywhere.

## Screens

| Menu | Phone |
| --- | --- |
| <img src="docs/menu.jpg" alt="The menu with filter tabs and drink cards" width="620"> | <img src="docs/phone.jpg" alt="The home screen on a phone" width="200"> |

## Run it

Download or clone the repository, then start any static file server in its folder:

```
python -m http.server 8000
```

Open http://localhost:8000. Serve it rather than double-clicking `index.html`: browsers block one of the cup effects on `file://` pages.

## How it is put together

| File | What is in it |
| --- | --- |
| `index.html` | Page structure and the inline SVG logo |
| `styles.css` | Layout, colour variables, phone layouts, reduced motion |
| `app.js` | Drink data, scene building, transitions, bag |
| `img/` | WebP cups and ingredients |
| `test/` | Browser checks: `node --test test/site.test.mjs` |

To show social links in the footer, put your addresses in `SOCIAL` near the end of `app.js`.

Each drink is one object in the `D` array at the top of `app.js`: name, price, colours, options and where each ingredient floats. Change a price or a colour there and the whole page follows. Animations use the Web Animations API and CSS 3D transforms.

## Contributing

Pull requests are welcome, including first ones. Pick an issue labelled `good first issue` or read [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

- The layout and motion recreate a concept site called "Sip Theory" that I saw in an Instagram reel by `SRII_TECH_`. The Havesome name is mine, and the logo comes from my own sketches.
- The cup and ingredient pictures are AI-generated.
- Built with the help of [Claude Code](https://claude.com/claude-code).
- Fonts: Anton, Lora and Sora from Google Fonts.

## Licence

The code is under the [MIT licence](LICENSE). The Havesome name and logo are not covered by it.
