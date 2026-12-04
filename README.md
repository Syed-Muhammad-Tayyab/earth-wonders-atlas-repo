<!-- ===================================================== -->
<!--   Earth Wonders Atlas — Developed by Syed Muhammad Tayyab   -->
<!-- ===================================================== -->

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff5f6d,35:ffc371,65:00c9a7,100:4facfe&height=130&section=header&text=Developed%20by%20Syed%20Muhammad%20Tayyab&fontSize=26&fontColor=ffffff&fontAlignY=38&animation=fadeIn" width="100%" alt="Developed by Syed Muhammad Tayyab"/>

<img src="docs/assets/banner.svg" width="100%" alt="Earth Wonders Atlas banner"/>

<a href="https://github.com/Syed-Muhammad-Tayyab/earth-wonders-atlas">
  <img src="https://readme-typing-svg.demolab.com?font=Sora&weight=700&size=24&duration=2800&pause=700&color=00B896&center=true&vCenter=true&width=760&lines=142+real+photographs+of+our+planet;From+the+Karakoram+to+the+Swiss+Alps;Dive+10%2C935+m+through+the+seven+seas;Three.js+%E2%80%A2+GSAP+%E2%80%A2+Lenis+%E2%80%A2+Anime.js;Front-end+only.+No+build+step.+Works+offline." alt="Typing intro"/>
</a>

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js"/>
  <img src="https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP"/>
  <img src="https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white" alt="WebGL"/>
</p>
<p>
  <img src="https://img.shields.io/badge/Photos-142-ff5f6d?style=flat-square" alt="142 photos"/>
  <img src="https://img.shields.io/badge/Chapters-10-ffc371?style=flat-square" alt="10 chapters"/>
  <img src="https://img.shields.io/badge/Animation%20techniques-60%2B-00c9a7?style=flat-square" alt="60+ techniques"/>
  <img src="https://img.shields.io/badge/Build%20step-none-4facfe?style=flat-square" alt="No build step"/>
  <img src="https://img.shields.io/badge/Responsive-desktop%20%7C%20tablet%20%7C%20mobile-a8e063?style=flat-square" alt="Responsive"/>
  <img src="https://img.shields.io/badge/License-MIT-ff7eb3?style=flat-square" alt="MIT"/>
</p>

<h3>
  <a href="https://syed-muhammad-tayyab.github.io/earth-wonders-atlas/">🌍 Live demo</a> ·
  <a href="docs/media/earth-wonders-atlas-desktop.mp4">🎬 Desktop video</a> ·
  <a href="#-gallery">🖼 Gallery</a> ·
  <a href="#-getting-started">🚀 Run it</a> ·
  <a href="#-how-it-works">⚙️ How it works</a>
</h3>

</div>

<img src="docs/assets/divider.svg" width="100%" alt=""/>

<details>
<summary><b>📑 Table of contents</b></summary>

- [About](#-about)
- [Preview](#-preview)
- [Highlights](#-highlights)
- [The ten chapters](#-the-ten-chapters)
- [Gallery](#-gallery)
- [Tech stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project structure](#-project-structure)
- [Colour palette & type](#-colour-palette--type)
- [How it works](#-how-it-works)
- [Animation techniques](#-animation-techniques)
- [Getting started](#-getting-started)
- [Deployment](#-deployment)
- [Performance & accessibility](#-performance--accessibility)
- [Roadmap](#-roadmap)
- [FAQ](#-faq)
- [Contributing](#-contributing)
- [License & credits](#-license--credits)
- [Developer](#-developer)

</details>

## 🌏 About

**Earth Wonders Atlas** is a long, single-page, front-end-only website that takes you on a scrolling journey across the planet. It's built around **142 hand-picked photographs from Unsplash**: the valleys and lakes of northern Pakistan, the Swiss Alps, American canyons, misty forests and the Amazon, the Sahara, a dive through the oceans, the New Seven Wonders, mirror-calm lakes, the aurora and the animals we share the planet with.

There's no framework and no build step. Open `index.html` through any static server and it runs, with every library bundled locally in `lib/`.

> [!NOTE]
> This is a design and animation showcase. The facts are accurate to the best of public sources. The newsletter form is a front-end demo and sends nothing.

## 🎬 Preview

<div align="center">
  <img src="docs/media/preview.gif" width="90%" alt="Animated preview of the opening globe and the Pakistan chapter"/>
  <br/>
  <sub>Opening globe → Pakistan chapter · the full 1920×1080 walkthrough (2 min 19 s) is in <a href="docs/media/earth-wonders-atlas-desktop.mp4"><code>docs/media/earth-wonders-atlas-desktop.mp4</code></a></sub>
</div>

## ✨ Highlights

| | Feature | What it does |
|:-:|---|---|
| 🌐 | **Interactive 3D globe** | Three.js particle globe with a custom GLSL fresnel atmosphere. Drag to spin; pins mark places on the page, and clicking one scrolls there. |
| ↔️ | **Horizontal Pakistan chapter** | 21 cards in a pinned section that scrolls sideways, with parallax inside each photo. |
| 🏔 | **Matterhorn accordion** | Seven panels that expand on hover and cycle on their own. |
| 🇺🇸 | **USA showcase** | Tabs for Yosemite, Grand Canyon, Yellowstone and Alaska, with a large crossfading photo and 3D tilt. |
| 🌲 | **Forest scroll scene** | Zoom and depth-of-field as you scroll, light rays, fireflies, and birds flying along a Bézier path. |
| 🏜 | **Living Sahara** | Morphing SVG dunes, wind-blown sand particles and a heat-shimmer filter. |
| 🌊 | **Ocean dive** | A depth meter runs from 0 to 10,935 m across six zones; the water colour darkens and each zone has its own slideshow. |
| 🏛 | **3D wonders carousel** | Drag, swipe or use the arrow keys; a photo strip shows every image of the wonder in front. |
| 🐾 | **Animal flip cards** | Nine species whose cards cycle through their photos and flip for a fact. |
| 🖼 | **All-142 gallery** | Masonry grid with category filters and live counts. |
| 🔎 | **Search & favourites** | Search all 142 photos, save favourites in a drawer, or press "Surprise me". |
| 💡 | **Lightbox** | Photo number, place, caption, a thumbnail strip, keyboard navigation and a "View on Unsplash" link. |

## 🗺 The ten chapters

| # | Chapter | Photos | Signature effect |
|:-:|---|:-:|---|
| 1 | 🇵🇰 **North of Pakistan** — Hunza, Attabad, Nanga Parbat, Fairy Meadows, Rush Lake, Saiful Muluk, Skardu | 21 | Pinned horizontal scroll |
| 2 | 🇨🇭 **Switzerland & Alps** — Matterhorn, Lauterbrunnen | 14 | Clip-path reveal + accordion + collage |
| 3 | 🇺🇸 **United States** — Yosemite, Grand Canyon, Yellowstone, Alaska | 13 | Tabbed showcase with auto-play |
| 4 | 🌲 **Forests & the Amazon** | 12 | Zoom scrub + parallax photo columns |
| 5 | 🏜 **The Sahara** | 3 | Morphing dunes + sand particles |
| 6 | 🌊 **Oceans** — surface, turtles, reefs, whales, jellyfish, polar ice | 26 | Scrollytelling depth gauge |
| 7 | 🏛 **New Seven Wonders** | 20 | 3D ring carousel |
| 8 | 💧 **Lakes** — Moraine, Bled, Attabad and more | 5 + reused | Flip-animated filter |
| ✦ | 🌌 **Aurora interlude** | 3 | Generative canvas ribbons |
| 9 | 🐅 **Animals** — lion, tiger, snow leopard, elephant, eagle, macaw, fox, red panda | 25 | Cycling 3D flip cards |
| 10 | 🖼 **The full collection** | 142 | Filterable masonry |

## 🖼 Gallery

<table>
  <tr>
    <td><img src="docs/screenshots/01-hero.jpg" alt="Hero with 3D globe"/><p align="center"><sub><b>Hero</b> · 3D particle globe</sub></p></td>
    <td><img src="docs/screenshots/02-pakistan.jpg" alt="North of Pakistan horizontal chapter"/><p align="center"><sub><b>North of Pakistan</b> · horizontal scroll</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/03-alps.jpg" alt="Alpine silence"/><p align="center"><sub><b>Alpine silence</b> · Matterhorn reveal</sub></p></td>
    <td><img src="docs/screenshots/04-alps-valley.jpg" alt="Lauterbrunnen collage"/><p align="center"><sub><b>Valley of 72 waterfalls</b></sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/05-usa.jpg" alt="Yosemite showcase"/><p align="center"><sub><b>USA</b> · Yosemite</sub></p></td>
    <td><img src="docs/screenshots/06-yellowstone.jpg" alt="Grand Prismatic Spring"/><p align="center"><sub><b>USA</b> · Yellowstone</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/07-forest.jpg" alt="Forest scene"/><p align="center"><sub><b>Breathe in the green</b> · rays, fireflies, birds</sub></p></td>
    <td><img src="docs/screenshots/08-amazon.jpg" alt="Amazon parallax columns"/><p align="center"><sub><b>Lungs of the planet</b> · parallax columns</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/09-sahara.jpg" alt="Sahara"/><p align="center"><sub><b>The Sahara</b> · morphing dunes</sub></p></td>
    <td><img src="docs/screenshots/10-ocean-surface.jpg" alt="Ocean surface"/><p align="center"><sub><b>Ocean dive</b> · surface</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/11-ocean-whales.jpg" alt="Twilight zone whales"/><p align="center"><sub><b>Twilight zone</b> · humpback whales</sub></p></td>
    <td><img src="docs/screenshots/12-ocean-midnight.jpg" alt="Midnight zone jellyfish"/><p align="center"><sub><b>Midnight zone</b> · jellyfish</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/13-seven-seas.jpg" alt="Seven seas cards"/><p align="center"><sub><b>The seven seas</b></sub></p></td>
    <td><img src="docs/screenshots/14-wonders.jpg" alt="Seven wonders 3D carousel"/><p align="center"><sub><b>New Seven Wonders</b> · 3D ring</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/15-lakes.jpg" alt="Lakes masonry"/><p align="center"><sub><b>Lakes</b> · filterable masonry</sub></p></td>
    <td><img src="docs/screenshots/16-aurora.jpg" alt="Aurora"/><p align="center"><sub><b>Skies that dance</b> · generative aurora</sub></p></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/17-animals.jpg" alt="Animal flip cards"/><p align="center"><sub><b>Animals</b> · flip cards</sub></p></td>
    <td><img src="docs/screenshots/18-collection.jpg" alt="All 142 photographs"/><p align="center"><sub><b>All 142 photographs</b></sub></p></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/19-lightbox.jpg" alt="Lightbox"/><p align="center"><sub><b>Lightbox</b> · caption, filmstrip, keyboard navigation, Unsplash link</sub></p></td>
  </tr>
</table>

## 🧰 Tech stack

| Layer | Technology | Used for |
|---|---|---|
| Markup & style | **HTML5, CSS3** | Layout, CSS grid/columns masonry, scroll-driven progress bar, keyframes, SVG filters |
| Logic | **Vanilla JavaScript (ES2020)** | Rendering from data, search, favourites, lightbox, filters |
| 3D | **Three.js r160 + GLSL** | Particle globe, fresnel atmosphere shader, raycast pins |
| Scroll & motion | **GSAP 3.12** — ScrollTrigger, MotionPath, Flip | Pinning, scrubbing, horizontal scroll, Bézier birds, layout animations |
| Smooth scroll | **Lenis 1.1** | Inertial smooth scrolling synced with ScrollTrigger |
| Micro-motion | **Anime.js 3.2** | SVG dune morphing, turbulence filters, staggered tech cloud |
| 2D effects | **Canvas 2D** | Fireflies, sand, bubbles and caustics, generative aurora |
| Fonts | **Sora + DM Sans** (Google Fonts) | Display and body type |
| Photos | **Unsplash** (142) | Every image, credited in the lightbox |

## 🏗 Architecture

```mermaid
flowchart LR
  A[index.html] --> B[css/style.css]
  A --> C[js/data.js<br/>142 photos: caption, place, Unsplash id]
  A --> D[js/app.js]
  D --> E[Render chapters from data]
  D --> F[Three.js globe]
  D --> G[GSAP + ScrollTrigger scenes]
  D --> H[Lenis smooth scroll]
  D --> I[Canvas FX<br/>fireflies · sand · bubbles · aurora]
  D --> J[Anime.js<br/>dunes · filters]
  D --> K[UI<br/>search · favourites · lightbox · filters]
  C --> E
  K -->|localStorage| L[(Saved favourites)]
```

```mermaid
sequenceDiagram
  participant U as Visitor
  participant L as Preloader
  participant S as Scenes
  participant G as Globe
  U->>L: opens page
  L->>L: draws logo, counts hero images
  L-->>S: ready → build ScrollTriggers
  S->>G: intro timeline (zoom + spin)
  U->>S: scrolls
  S->>G: camera moves with scroll
  S-->>U: pinned / scrubbed chapters
  U->>S: clicks a photo
  S-->>U: lightbox with filmstrip
```

## 📁 Project structure

```text
earth-wonders-atlas/
├── 📄 index.html                 # Page shell and all chapters
├── 🎨 css/
│   └── style.css                 # Theme, components, responsive rules
├── ⚙️ js/
│   ├── data.js                   # 142 photos: number, chapter, title, place, caption, Unsplash id, ratio
│   └── app.js                    # Rendering, animation, interaction
├── 📚 lib/                       # Local copies of the libraries (no CDN needed)
│   ├── three.min.js
│   ├── gsap.min.js · ScrollTrigger.min.js · MotionPathPlugin.min.js · Flip.min.js
│   ├── lenis.min.js
│   └── anime.min.js
├── 🖼 img/
│   ├── p001.jpg … p142.jpg       # Full-size photos (max 1280 px)
│   └── t/p001.jpg … p142.jpg     # Thumbnails (max 560 px)
├── 📘 docs/
│   ├── assets/                   # banner.svg, divider.svg
│   ├── screenshots/              # README gallery
│   └── media/                    # preview.gif, desktop video (mp4)
├── 🤖 .github/
│   ├── workflows/pages.yml       # Deploys to GitHub Pages
│   ├── ISSUE_TEMPLATE/           # Bug and feature templates
│   └── PULL_REQUEST_TEMPLATE.md
├── .editorconfig · .gitattributes · .gitignore
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · LICENSE
└── README.md
```

## 🎨 Colour palette & type

| Swatch | Name | Hex | Role |
|:-:|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20%20%20-ff5f6d?style=for-the-badge) | Coral | `#ff5f6d` | Sunrise gradient start, accents |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-ffc371?style=for-the-badge) | Amber | `#ffc371` | Sunrise gradient end |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-a8e063?style=for-the-badge) | Meadow | `#a8e063` | Forest and meadow accents |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-00c9a7?style=for-the-badge) | Teal | `#00c9a7` | Lagoon gradient, focus rings |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-4facfe?style=for-the-badge) | Sky | `#4facfe` | Lagoon gradient end, globe glow |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-ff7eb3?style=for-the-badge) | Blossom | `#ff7eb3` | Rainbow gradient, atmosphere |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-14202b?style=for-the-badge) | Ink | `#14202b` | Text |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-ffffff?style=for-the-badge) | White | `#ffffff` | Base theme |

**Type:** Sora (700–800) for headings · DM Sans (400–700) for body text.

## ⚙️ How it works

<details>
<summary><b>1 · Data-driven rendering</b></summary>

`js/data.js` holds one record per photo: number, chapter, title, place, caption, Unsplash id and aspect ratio. `app.js` builds every chapter, the search index, the favourites and the lightbox from that one array, so changing a caption in one place updates it everywhere.
</details>

<details>
<summary><b>2 · The globe</b></summary>

About 5,200 points on a Fibonacci sphere are coloured by latitude along the rainbow palette. A back-faced sphere with a custom fresnel shader makes the glowing atmosphere. Pins are positioned from latitude/longitude; a raycaster shows a tooltip on hover and scrolls to the chapter on click. Drag rotation has inertia, and scrolling moves the camera.
</details>

<details>
<summary><b>3 · Pinned and scrubbed scenes</b></summary>

GSAP ScrollTrigger pins the Pakistan section and translates the card track sideways. Each card image gets its own parallax through `containerAnimation`. The forest and ocean use CSS `position: sticky` with scrubbed timelines. The ocean converts scroll progress into a depth, a zone and a gradient colour.
</details>

<details>
<summary><b>4 · Smooth scroll</b></summary>

Lenis drives inertial scrolling and feeds ScrollTrigger on every frame through `gsap.ticker`, so pinned scenes never jitter. Opening the lightbox pauses Lenis.
</details>

<details>
<summary><b>5 · Effects</b></summary>

Canvas 2D loops draw the fireflies, sand, bubbles with caustic light, and the generative aurora; each runs only while visible (IntersectionObserver). SVG `feTurbulence` + `feDisplacementMap` create the liquid and heat-shimmer text, animated by Anime.js.
</details>

<details>
<summary><b>6 · Filters, favourites and search</b></summary>

GSAP Flip animates layout changes when the lake, animal and collection filters change. Favourites are stored in `localStorage` (wrapped in try/catch). Search matches title, place, caption and chapter across all 142 photos.
</details>

## 🎞 Animation techniques

<details>
<summary><b>Show all 60+ techniques used on the page</b></summary>

`Three.js` · `WebGL` · `GLSL shader (fresnel)` · `Interactive 3D` · `Real-time rendering` · `Particle systems` · `Camera animation` · `Scroll-based camera movement` · `GSAP` · `ScrollTrigger` · `Timeline animation` · `Keyframe animation` · `Easing functions` · `Spring physics (cursor)` · `Pinned scroll sections` · `Horizontal scrolling` · `Scroll scrubbing` · `Scrollytelling` · `Parallax scrolling` · `Parallax photo columns` · `3D scroll animation` · `Scroll progress animation` · `CSS scroll-driven animations` · `Smooth scrolling (Lenis)` · `Infinite marquee` · `GSAP Flip layout animation` · `Accordion flex animation` · `Crossfade slideshows` · `Ken Burns zoom` · `Bézier / MotionPath animation` · `Character animation (birds)` · `Frame-by-frame (steps)` · `Anime.js` · `SVG animation` · `SVG path morphing` · `Shape interpolation` · `Logo animation` · `Line drawing (stroke)` · `Kinetic typography` · `Motion typography` · `Canvas animation` · `Generative animation (aurora)` · `Procedural animation` · `Particle animation` · `Liquid effect (SVG turbulence)` · `Heat-shimmer distortion` · `Volumetric light rays` · `Depth-of-field blur` · `Lens flare` · `Bloom glow` · `Morphing blobs` · `Micro-interactions` · `UI animation` · `Infographic animation` · `Explainer animation` · `Interactive storytelling` · `Object transformation` · `3D card flip` · `3D ring carousel` · `Perspective tilt + glare` · `CSS masonry` · `Web Animations API`

</details>

## 🚀 Getting started

> [!IMPORTANT]
> Serve the folder over HTTP. Opening `index.html` straight from the file system can block some features in certain browsers.

```bash
# 1. Clone
git clone https://github.com/Syed-Muhammad-Tayyab/earth-wonders-atlas.git
cd earth-wonders-atlas

# 2. Serve (pick one)
npx serve .                 # Node
python -m http.server 8080  # Python
# or VS Code → "Open with Live Server"

# 3. Open
http://localhost:8080
```

No `npm install` and no build step. All libraries live in `lib/`.

## 🌐 Deployment

| Host | How |
|---|---|
| **GitHub Pages** | Push to `main`. The included workflow `.github/workflows/pages.yml` publishes the site. In the repo, set **Settings → Pages → Source: GitHub Actions** once. |
| **Netlify** | Drag the folder onto app.netlify.com/drop, or connect the repo with publish directory `.` |
| **Vercel** | `vercel --prod` from the folder (framework: *Other*, no build command). |

> [!TIP]
> `docs/media/earth-wonders-atlas-desktop.mp4` is about 48 MB. GitHub accepts it (the limit is 100 MB per file), but if you want a lighter repo, delete it and upload the video to the README through GitHub's editor instead.

## ⚡ Performance & accessibility

- **Two image sizes:** cards and grids load 560 px thumbnails; only the large backgrounds and the lightbox load the 1280 px photos.
- **Lazy loading:** below-the-fold images use `loading="lazy"`; canvas loops and the globe pause when off-screen.
- **Reduced motion:** with `prefers-reduced-motion`, smooth scrolling, scrubbed scenes and loops are switched off.
- **Keyboard:** the lightbox, carousel, flip cards and filters work with Enter, Space, arrows and Escape; focus rings are visible.
- **Responsive:** tested at 1920, 1440, 860, 600 and 390 px widths; the horizontal chapter becomes a swipeable scroller on phones.

## 🛣 Roadmap

- [x] 3D globe with clickable pins
- [x] Ten chapters built from 142 photographs
- [x] Search, favourites, lightbox and filters
- [x] Desktop walkthrough video
- [ ] Dark "night atlas" theme
- [ ] Urdu translation
- [ ] WebP/AVIF versions of every photo
- [ ] Offline support through a service worker
- [ ] Map view of all 142 photo locations

## ❓ FAQ

<details><summary><b>Do I need Node or a build tool?</b></summary>
No. Any static server works; the libraries are bundled in <code>lib/</code>.
</details>

<details><summary><b>Can I swap in my own photos?</b></summary>
Yes. Replace files in <code>img/</code> and <code>img/t/</code> with the same names, then update the matching records in <code>js/data.js</code>.
</details>

<details><summary><b>Why is the site about 26 MB?</b></summary>
It carries 142 photos at two sizes. Most of that loads lazily, so the first screen needs only a few hundred kilobytes of images.
</details>

<details><summary><b>Is the newsletter form real?</b></summary>
No. It validates the email address and shows a message, but nothing is sent.
</details>

## 🤝 Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

```bash
git checkout -b feature/your-idea
git commit -m "feat: describe your change"
git push origin feature/your-idea   # then open a pull request
```

## 📜 License & credits

- **Code:** [MIT](LICENSE) © Syed Muhammad Tayyab
- **Photographs:** all 142 are from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license). Each photo's "View on Unsplash" link in the lightbox credits its photographer. Photo #113 is a reproduction of Albert Bierstadt's painting *Gates of the Yosemite* (c. 1882), shared by the Smithsonian.
- **Libraries:** [Three.js](https://threejs.org) (MIT) · [GSAP](https://gsap.com) (GreenSock standard license) · [Lenis](https://github.com/darkroomengineering/lenis) (MIT) · [Anime.js](https://animejs.com) (MIT)
- **Fonts:** [Sora](https://fonts.google.com/specimen/Sora) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) (SIL Open Font License)

## 👨‍💻 Developer

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Sora&weight=700&size=22&duration=3000&pause=800&color=FF5F6D&center=true&vCenter=true&width=600&lines=Syed+Muhammad+Tayyab;BSCS+%E2%80%A2+Information+Security;Web+%26+full-stack+developer" alt="Syed Muhammad Tayyab"/>

**Syed Muhammad Tayyab** · Islamabad, Pakistan

<a href="https://github.com/Syed-Muhammad-Tayyab"><img src="https://img.shields.io/badge/GitHub-Syed--Muhammad--Tayyab-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub profile"/></a>

<sub>If you enjoyed the journey, a ⭐ on the repo helps a lot.</sub>

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:4facfe,35:00c9a7,65:ffc371,100:ff5f6d&height=120&section=footer&text=Earth%20Wonders%20Atlas&fontSize=24&fontColor=ffffff&fontAlignY=70" width="100%" alt="Footer"/>
