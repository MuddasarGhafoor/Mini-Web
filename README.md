<div align="center">

<img src="assets/logo.svg" alt="MiniWeb logo" width="96" />

# MiniWeb - Small Web Projects

A gallery of 60 small websites and UI components, built one at a time with plain HTML, CSS and JavaScript while learning the basics. Search them, filter by category, and open any project on its own page.

[![Live Demo](https://img.shields.io/badge/Live_Demo-muddasarghafoor.github.io-2f6b4f?style=for-the-badge&logo=githubpages&logoColor=white)](https://muddasarghafoor.github.io/Mini-Web/)

![HTML](https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222222?logo=githubpages&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-2f6b4f)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="The MiniWeb gallery in the light theme" width="100%" />
</p>

| Dark theme | Category dropdown |
| :---: | :---: |
| ![The gallery in the dark theme](docs/screenshots/home-dark.png) | ![The custom category dropdown, open](docs/screenshots/dropdown.png) |

| Search | A project on its own page |
| :---: | :---: |
| ![Searching for clock shows two projects](docs/screenshots/search.png) | ![The Tic Tac Toe project open on its own page](docs/screenshots/project.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="The gallery on a phone, light theme" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-dark.png" alt="The gallery on a phone, dark theme" width="260" />
</p>

## Table of contents

- [About](#about)
- [Features](#features)
- [Projects](#projects)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Adding a MiniWeb](#adding-a-miniweb)
- [How CodePlay uses this repo](#how-codeplay-uses-this-repo)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [License](#license)

## About

**MiniWeb** collects the small projects built while learning web development: cards, navigation bars, clocks, calculators, games and CSS experiments. Each one is a single page or a single section, written in plain HTML, CSS and JavaScript, with no frameworks and no build tools.

The page at the root of this repo is a gallery for all of them. It reads the project list from [`miniweb.json`](miniweb.json), so adding a project never means touching the gallery's code. The same file feeds the MiniWeb page on [CodePlay](https://codeplay-steel.vercel.app/miniweb), so both sites always show the same projects.

## Features

- **Search across everything**: title, description, category, number and tech. Several words narrow the results, and pressing <kbd>/</kbd> jumps to the search box.
- **Custom category dropdown** with a count for each category and full keyboard support: arrow keys, <kbd>Home</kbd> and <kbd>End</kbd>, <kbd>Enter</kbd>, <kbd>Esc</kbd>, and typing a letter to jump to a category.
- **Shareable views**: the search and category live in the address bar (`?q=clock&category=Time`), so a link opens the same results, and coming back from a project keeps them.
- **Every project on its own page**, at its own address, with its own design untouched.
- **Light and dark themes** for the gallery: it follows the system setting until a visitor picks one, then remembers the choice. Projects keep their own look.
- **Responsive** from small phones to wide screens, with lazy-loaded thumbnails, a themed scrollbar and reduced-motion support.
- **No build step and no dependencies**: the files are served exactly as they are.

## Projects

60 projects in 7 categories. Every name links to the project's live page.

| Category | Projects | Includes |
| --- | :---: | --- |
| Animations | 9 | [3D Rotation](https://muddasarghafoor.github.io/Mini-Web/04_3D_Rotation/), [Text Image](https://muddasarghafoor.github.io/Mini-Web/11_Text_Image/), [Custom Cursor](https://muddasarghafoor.github.io/Mini-Web/18_Cursor/) |
| Cards | 8 | [Content Card](https://muddasarghafoor.github.io/Mini-Web/03_Content_Card/), [Menu Cards](https://muddasarghafoor.github.io/Mini-Web/08_Menu_Cards/), [Article Preview Card](https://muddasarghafoor.github.io/Mini-Web/13_Article_Preview_Card/) |
| Components | 9 | [Transparent Login Form](https://muddasarghafoor.github.io/Mini-Web/06_Transparent_Login_Form/), [Rating Component](https://muddasarghafoor.github.io/Mini-Web/09_Rating_Component/), [Image Uploader](https://muddasarghafoor.github.io/Mini-Web/10_Image_Uploader/) |
| Games & Fun | 9 | [Code Joke](https://muddasarghafoor.github.io/Mini-Web/01_Code_Joke/), [Random Color Changer](https://muddasarghafoor.github.io/Mini-Web/21_Color_Changer/), [Copy Paste Prank](https://muddasarghafoor.github.io/Mini-Web/23_Copy_Paste/) |
| Navigation | 6 | [Navigation Hover](https://muddasarghafoor.github.io/Mini-Web/05_Navigation_hover/), [Links Navigation](https://muddasarghafoor.github.io/Mini-Web/07_Links_Navigation/), [Hamburger Menu](https://muddasarghafoor.github.io/Mini-Web/12_Hamburger_Menu/) |
| Time | 5 | [Digital Clock](https://muddasarghafoor.github.io/Mini-Web/02_Digital_Clock/), [Calendar Date](https://muddasarghafoor.github.io/Mini-Web/26_Date/), [Stopwatch](https://muddasarghafoor.github.io/Mini-Web/29_Stopwatch/) |
| Tools | 14 | [To-Do List](https://muddasarghafoor.github.io/Mini-Web/24_ToDo_List/), [Calculator](https://muddasarghafoor.github.io/Mini-Web/25_Calculator/), [AI Assistant](https://muddasarghafoor.github.io/Mini-Web/27_AI_Assistant/) |

<details>
<summary><b>All 60 projects</b></summary>

| # | Project | Category | Built with |
| :---: | --- | --- | --- |
| 01 | [Code Joke](https://muddasarghafoor.github.io/Mini-Web/01_Code_Joke/) | Games & Fun | HTML · CSS · JS |
| 02 | [Digital Clock](https://muddasarghafoor.github.io/Mini-Web/02_Digital_Clock/) | Time | HTML · CSS · JS |
| 03 | [Content Card](https://muddasarghafoor.github.io/Mini-Web/03_Content_Card/) | Cards | HTML · CSS |
| 04 | [3D Rotation](https://muddasarghafoor.github.io/Mini-Web/04_3D_Rotation/) | Animations | HTML · CSS |
| 05 | [Navigation Hover](https://muddasarghafoor.github.io/Mini-Web/05_Navigation_hover/) | Navigation | HTML · CSS |
| 06 | [Transparent Login Form](https://muddasarghafoor.github.io/Mini-Web/06_Transparent_Login_Form/) | Components | HTML · CSS |
| 07 | [Links Navigation](https://muddasarghafoor.github.io/Mini-Web/07_Links_Navigation/) | Navigation | HTML · CSS |
| 08 | [Menu Cards](https://muddasarghafoor.github.io/Mini-Web/08_Menu_Cards/) | Cards | HTML · CSS |
| 09 | [Rating Component](https://muddasarghafoor.github.io/Mini-Web/09_Rating_Component/) | Components | HTML · CSS · JS |
| 10 | [Image Uploader](https://muddasarghafoor.github.io/Mini-Web/10_Image_Uploader/) | Components | HTML · CSS · JS |
| 11 | [Text Image](https://muddasarghafoor.github.io/Mini-Web/11_Text_Image/) | Animations | HTML · CSS |
| 12 | [Hamburger Menu](https://muddasarghafoor.github.io/Mini-Web/12_Hamburger_Menu/) | Navigation | HTML · CSS · JS |
| 13 | [Article Preview Card](https://muddasarghafoor.github.io/Mini-Web/13_Article_Preview_Card/) | Cards | HTML · CSS · JS |
| 14 | [Menu Button Extended](https://muddasarghafoor.github.io/Mini-Web/14_Menu_Button_Extended/) | Navigation | HTML · CSS · JS |
| 15 | [Profile Card](https://muddasarghafoor.github.io/Mini-Web/15_Profile/) | Cards | HTML · CSS · JS |
| 16 | [Toggle Button](https://muddasarghafoor.github.io/Mini-Web/16_Button/) | Components | HTML · CSS |
| 17 | [Teacher Card](https://muddasarghafoor.github.io/Mini-Web/17_Teacher_Card/) | Cards | HTML · CSS |
| 18 | [Custom Cursor](https://muddasarghafoor.github.io/Mini-Web/18_Cursor/) | Animations | HTML · CSS · JS |
| 19 | [Product Card](https://muddasarghafoor.github.io/Mini-Web/19_Product_Card/) | Cards | HTML · CSS |
| 20 | [NFT Card](https://muddasarghafoor.github.io/Mini-Web/20_NFT_Card/) | Cards | HTML · CSS |
| 21 | [Random Color Changer](https://muddasarghafoor.github.io/Mini-Web/21_Color_Changer/) | Games & Fun | HTML · CSS · JS |
| 22 | [Animated Rings](https://muddasarghafoor.github.io/Mini-Web/22_Lines/) | Animations | HTML · CSS |
| 23 | [Copy Paste Prank](https://muddasarghafoor.github.io/Mini-Web/23_Copy_Paste/) | Games & Fun | HTML · CSS · JS |
| 24 | [To-Do List](https://muddasarghafoor.github.io/Mini-Web/24_ToDo_List/) | Tools | HTML · CSS · JS |
| 25 | [Calculator](https://muddasarghafoor.github.io/Mini-Web/25_Calculator/) | Tools | HTML · CSS · JS |
| 26 | [Calendar Date](https://muddasarghafoor.github.io/Mini-Web/26_Date/) | Time | HTML · CSS · JS |
| 27 | [AI Assistant](https://muddasarghafoor.github.io/Mini-Web/27_AI_Assistant/) | Tools | HTML · CSS · JS |
| 28 | [Password Generator](https://muddasarghafoor.github.io/Mini-Web/28_Password_Generator/) | Tools | HTML · CSS · JS |
| 29 | [Stopwatch](https://muddasarghafoor.github.io/Mini-Web/29_Stopwatch/) | Time | HTML · CSS · JS |
| 30 | [Accordion](https://muddasarghafoor.github.io/Mini-Web/30_Accordion/) | Components | HTML · CSS |
| 31 | [Menu Button](https://muddasarghafoor.github.io/Mini-Web/31_Menu_Button/) | Navigation | HTML · CSS · JS |
| 32 | [Password Indicator](https://muddasarghafoor.github.io/Mini-Web/32_Password_Indicator/) | Components | HTML · CSS · JS |
| 33 | [Quiz App](https://muddasarghafoor.github.io/Mini-Web/33_Quiz_App/) | Games & Fun | HTML · CSS · JS |
| 34 | [Tic Tac Toe](https://muddasarghafoor.github.io/Mini-Web/34_Tic_Tac_Toe/) | Games & Fun | HTML · CSS · JS |
| 35 | [Decimal To Binary](https://muddasarghafoor.github.io/Mini-Web/35_Decimal_To_Binary/) | Tools | HTML · CSS · JS |
| 36 | [Weather App](https://muddasarghafoor.github.io/Mini-Web/36_Weather_App/) | Tools | HTML · CSS |
| 37 | [Random Emoji](https://muddasarghafoor.github.io/Mini-Web/37_Emoji/) | Games & Fun | HTML · CSS · JS |
| 38 | [Pikachu Animation](https://muddasarghafoor.github.io/Mini-Web/38_Pikachu/) | Animations | HTML · CSS · JS |
| 39 | [Solar System](https://muddasarghafoor.github.io/Mini-Web/39_Solar_System/) | Animations | HTML · CSS |
| 40 | [Age Calculator](https://muddasarghafoor.github.io/Mini-Web/40_Age_Calculator/) | Tools | HTML · CSS · JS |
| 41 | [Random Password Generator](https://muddasarghafoor.github.io/Mini-Web/41_Random_Password_Generator/) | Tools | HTML · CSS · JS |
| 42 | [Note App](https://muddasarghafoor.github.io/Mini-Web/42_Note_App/) | Tools | HTML · CSS · JS |
| 43 | [Squares Loader](https://muddasarghafoor.github.io/Mini-Web/43_Squares/) | Animations | HTML · CSS |
| 44 | [Analog Clock](https://muddasarghafoor.github.io/Mini-Web/44_Clock/) | Time | HTML · CSS · JS |
| 45 | [Text To Speech](https://muddasarghafoor.github.io/Mini-Web/45_Text_To_Speech/) | Tools | HTML · CSS · JS |
| 46 | [Calculator UI](https://muddasarghafoor.github.io/Mini-Web/46_Calculator/) | Tools | HTML · CSS |
| 47 | [Stopwatch Timer](https://muddasarghafoor.github.io/Mini-Web/47_Stopwatch/) | Time | HTML · CSS · JS |
| 48 | [Popup Modal](https://muddasarghafoor.github.io/Mini-Web/48_Popup/) | Components | HTML · CSS · JS |
| 49 | [Image Gallery](https://muddasarghafoor.github.io/Mini-Web/49_Image_gallery/) | Components | HTML · CSS · JS |
| 50 | [Currency Converter](https://muddasarghafoor.github.io/Mini-Web/50_Money_Exchange/) | Tools | HTML · CSS · JS |
| 51 | [Nav Links](https://muddasarghafoor.github.io/Mini-Web/51_Nav_Links/) | Navigation | HTML · CSS · JS |
| 52 | [Button Hover](https://muddasarghafoor.github.io/Mini-Web/52_Button_Hover/) | Components | HTML · CSS |
| 53 | [Rotating Images](https://muddasarghafoor.github.io/Mini-Web/53_Rotating_Images/) | Animations | HTML · CSS · JS |
| 54 | [Light Bulb](https://muddasarghafoor.github.io/Mini-Web/54_Bulb/) | Games & Fun | HTML · CSS · JS |
| 55 | [Jokes Generator](https://muddasarghafoor.github.io/Mini-Web/55_Jokes/) | Games & Fun | HTML · CSS · JS |
| 56 | [Shape Clicker Game](https://muddasarghafoor.github.io/Mini-Web/56_Shape_Clicker/) | Games & Fun | HTML · CSS · JS |
| 57 | [Word Counter](https://muddasarghafoor.github.io/Mini-Web/57_Word_Counter/) | Tools | HTML · CSS · JS |
| 58 | [Hanging Icon Cards](https://muddasarghafoor.github.io/Mini-Web/58_Card/) | Cards | HTML · CSS |
| 59 | [SQL Tuple Formatter](https://muddasarghafoor.github.io/Mini-Web/59_SQL_Tuple_Formatter/) | Tools | HTML · CSS · JS |
| 60 | [CSS Battles](https://muddasarghafoor.github.io/Mini-Web/60_Battles/) | Animations | HTML · CSS |

</details>

## Tech stack

| Layer | Technology |
| --- | --- |
| Pages | HTML5, CSS3 (custom properties, grid, flexbox, animations) |
| Gallery | Vanilla JavaScript: `fetch`, `URLSearchParams`, the History API and `localStorage` |
| Data | [`miniweb.json`](miniweb.json), shared with CodePlay |
| Hosting | [GitHub Pages](https://pages.github.com/) |

## Project structure

```text
Mini-Web/
├── index.html           # The gallery page
├── assets/
│   ├── style.css        # Gallery styles, light and dark themes
│   ├── script.js        # Loads miniweb.json, search, category dropdown, theme toggle
│   └── logo.svg         # Logo and favicon
├── miniweb.json         # Every project's title, description, category and tech
├── thumbnails/          # One card image per project, named after its folder
├── 01_Code_Joke/        # One folder per project, each with its own index.html
├── …
├── 60_Battles/
├── docs/screenshots/    # Images used in this README
├── .nojekyll            # Tells GitHub Pages to serve the files exactly as they are
└── LICENSE
```

## Getting started

### Prerequisites

- A modern browser
- [Python 3](https://www.python.org/) or any other static file server

### 1. Clone the repository

```bash
git clone https://github.com/MuddasarGhafoor/Mini-Web.git
cd Mini-Web
```

### 2. Run a local server

The gallery loads `miniweb.json` with `fetch`, which browsers block for pages opened straight from disk, so serve the folder instead:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). `npx serve` or the VS Code Live Server extension work too.

A single project doesn't need a server: open the `index.html` inside its folder.

## Adding a MiniWeb

1. **Create the folder**, numbered after the last one, for example `61_Weather_Card/`, with an `index.html` inside.
   Link files relative to the folder (`style.css`, `images/sun.png`), never from the root (`/style.css`).
2. **Add a thumbnail**: `thumbnails/61_Weather_Card.png`. Keep it wide like the others; cards crop it to 16:9 from the top.
3. **Add its entry** at the end of the `miniwebs` list in `miniweb.json`:

   ```json
   {
     "id": 61,
     "folder": "61_Weather_Card",
     "title": "Weather Card",
     "category": "Components",
     "description": "One or two sentences on what it is and what it does.",
     "tech": ["html5", "css3", "javascript"]
   }
   ```

4. **Check it locally** with the server from [Getting started](#getting-started): the new card should appear, and open the project.
5. **Push.** GitHub Pages republishes in a minute or two.

To change an existing project, edit its files or its entry in `miniweb.json` and push.

### `miniweb.json` fields

| Field | What it is |
| --- | --- |
| `intro` | The line of text at the top of CodePlay's MiniWeb page. |
| `id` | The card number, shown as `61`. Keep it unique and in order. |
| `folder` | The project's folder name, exactly as written, including upper and lower case. |
| `title` | The card heading. |
| `category` | The group it's listed under in the dropdown. A new name adds a new category. |
| `description` | The card text. Cards show the first three lines. |
| `tech` | What it's built with, as [Devicon](https://devicon.dev) names: `html5`, `css3`, `javascript` and so on. The gallery shows them as text, CodePlay as icons. |
| `thumbnail` | *Optional.* Only needed when the image isn't `thumbnails/<folder>.png`, for example `"61_Weather_Card.jpg"`. |

### Good to know

- **Letter case matters online.** `Image.png` and `image.png` are different files on GitHub Pages, even though Windows treats them as the same.
- **JSON is strict.** Every entry except the last needs a comma after its closing `}`, and text goes in double quotes. If the file can't be read, the gallery shows an error, so check locally before pushing.

## How CodePlay uses this repo

[CodePlay](https://codeplay-steel.vercel.app/) is the main showcase for these and other projects. Its MiniWeb page reads `miniweb.json` from this repo's GitHub Pages site and shows every project from here, so **a push to this repo updates both sites**: the gallery straight away, and CodePlay within about 10 minutes. Nothing needs changing in the CodePlay repo.

The difference is how projects open: CodePlay shows them inside its own viewer, while this gallery opens each one on its own page.

## Deployment

The site runs on GitHub Pages, straight from the `main` branch, with nothing to build:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. Save. Every push to `main` republishes the site in a minute or two.

The `.nojekyll` file makes Pages serve every file exactly as it is, without Jekyll processing.

To host it on [Vercel](https://vercel.com/new) instead, import the repository, set **Framework Preset** to **Other**, leave the build command and output directory empty, and deploy. CodePlay would then need to point at the new address.

## Roadmap

- [ ] Lighter thumbnails (WebP, about 1280px wide) for faster loading
- [ ] A social preview image for nicer link previews
- [ ] More projects

## License

Released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Portfolio](https://muddasar-ali.vercel.app/) · [Live demo](https://muddasarghafoor.github.io/Mini-Web/)

</div>
