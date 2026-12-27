# Ombra Lite — a coffee bar page that knows when it is open

A one-page website for a coffee bar, café or bakery. Open `index.html` and it runs. No npm install, no bundler, no CDN, not even a webfont — it works from a hard drive, from a USB stick, and with the network unplugged.

Three languages in the header: **English, Polish and Ukrainian**. Light and dark. Twelve menu items that live in a data file, not in the markup.

![Home](docs/home.png)

**[Live demo](https://Anatolii198.github.io/ombra-lite/)** · light and dark · English / Polish / Ukrainian

---

## The hook: the page works out its own opening hours

Most café sites print a table of hours and leave the visitor to do the arithmetic. This one reads the clock and says what it means, in the hero and again in the hours table:

> **Open now** · until 19:00 — or — **Open now** · closing in 40 min — or — **Closed** · opens tomorrow at 09:00

You write the week once, in `js/config.js`, in 24-hour time. `null` is a closed day.

```js
hours: {
  mon: ['07:30', '19:00'],
  tue: ['07:30', '19:00'],
  fri: ['07:30', '21:00'],
  sat: ['09:00', '21:00'],
  sun: ['09:00', '17:00'],
},
```

Everything else follows from that one block:

| What it does | How |
|---|---|
| Open or closed right now | compares the clock to today's row |
| "closing in 40 min" | switches over from "until 19:00" inside the last hour |
| "opens tomorrow at 09:00" | walks forward day by day, skipping closed ones, so a Sunday-evening visitor is told about Monday |
| today's row marked in the table | a dot, in the visitor's own language |
| the line refreshes itself | `setInterval` once a minute, so a tab left open does not lie |

No library, no timezone database, about forty lines. Minutes since midnight is the whole trick:

```js
function minutes(hhmm) {
  const p = hhmm.split(':');
  return (+p[0]) * 60 + (+p[1]);
}
```

The one thing it does not do: it reads the **visitor's** clock, not the café's. For a local café that is the same clock. If your visitors are in other countries, pin the timezone.

![Opening hours, dark theme, Ukrainian](docs/hours-dark.png)

---

## The menu is data

Three categories, twelve items, one array in `js/menu.js`. Not one of them is written into the HTML, so editing the menu never means editing a page.

```js
const MENU = [
  {
    id: 'coffee',
    photo: 'img/cat-coffee.jpg',
    t: { en: 'Coffee', pl: 'Kawa', uk: 'Кава' },
    items: [
      { price: 14, veg: false,
        t: { en: 'Espresso', pl: 'Espresso', uk: 'Еспресо' },
        d: { en: 'Brazil, Cerrado. Cocoa and baked apple.', /* … */ } },
    ],
  },
];
```

`price` is a plain number — the currency and the thousands separator come from `js/config.js` and are formatted per language, so `14` becomes `14,00 zł` in Polish and `PLN 14.00` in English. Change `currency: 'PLN'` to `'EUR'` and every price on the page follows.

The strip of facts under the hero is counted from the same file at load — items, categories, seats. Add a thirteenth drink and the page says thirteen without anyone remembering to update it.

---

## Three languages, written apart

Each dish carries its three names side by side, and the interface words live separately in `js/i18n.js`. The switcher is built from whatever languages that file contains — drop a block and the button loses an entry, add one and it gains an entry; nothing else needs changing.

Writing them apart is the point. When three languages sit inside one dish, side by side, you stop writing a menu and start translating line by line — and a translated menu always reads like one. Apart, each language gets its own words, and you can hand one block to a native speaker without the English next to it.

Money is not translated by hand either: `Intl.NumberFormat` gets the locale from the config, so the decimal comma, the space in the thousands and the side the currency sits on are the browser's job. `17` is `17,00 zł` in Polish and `PLN 17.00` in English, from the same number.

---

## Zero external requests

Open the network tab: four images, four scripts, one stylesheet, all local. No Google Fonts, no analytics, no map iframe, no cookie banner — the map is a plain link, which is also why there is nothing to consent to. Type is the system stack; the icons are inline SVG.

That is not a purity exercise. It is why the page opens in well under a second on a phone on café wifi, and why it still works when the wifi does not.

---

## What is in here

```
index.html      the page
404.html        not found
css/style.css   one stylesheet
js/config.js    name, contacts, hours, currency — edit this first
js/menu.js      the menu
js/i18n.js      interface words, three languages
js/main.js      the hours engine, the menu rendering, theme and language
img/            four photographs
docs/           the screenshots in this README
```

---

## Lite and the full version

This repository is the free cut. The paid template is the same code with the parts a café actually sells on:

| | Lite (here) | Ombra, full |
|---|---|---|
| Hero, facts strip, menu, hours | yes | yes |
| Opening-hours engine | yes | yes |
| Three languages, light and dark | yes | yes |
| Table booking form (with an honest demo mode) | — | yes |
| Story and roastery sections | — | yes |
| Photo gallery and guest reviews | — | yes |
| Photographs | 4 | 10 |
| Documentation and setup guide | — | yes |

**Full template — $29:** [Payhip](https://payhip.com/b/3wsNb) · [Gumroad](https://tolya89.gumroad.com/l/ombra-cafe) · [live demo](https://ombra-cafe-template.netlify.app)

---

## Credits and licence

Code: MIT, see `LICENSE`. Use it, change it, ship a client site on it.

The four photographs in `img/` were generated with AI for this template — they are not pictures of a real place and no real person is in them. They are there so the page is complete the moment you open it; replace them with photographs of your own café.

Built by [NovaWeb Design](https://novaweb-design-pl.netlify.app/), Warsaw.
