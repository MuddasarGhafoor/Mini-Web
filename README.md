# Mini-Web

A collection of single-page websites and UI components, built with plain HTML, CSS and JavaScript while learning.

Every site here is shown on **CodePlay**: https://codeplay-steel.vercel.app/miniweb

The repo is published with GitHub Pages, and CodePlay reads everything from there: the sites, the thumbnails and `miniweb.json`. **A push here updates CodePlay automatically**, usually within about 10 minutes. Nothing needs changing in the CodePlay repo.

## What's in here

```
Mini-Web/
├── 01_Code_Joke/ … 60_Battles/   one folder per site, each with its own index.html
├── thumbnails/                    one card image per site, named after its folder
├── miniweb.json                   the card details CodePlay shows for each site
├── .nojekyll                      tells GitHub Pages to serve the files exactly as they are
└── README.md
```

Each site is also live on its own at `https://muddasarghafoor.github.io/Mini-Web/<folder>/`.

## Add a new MiniWeb

1. **Create the folder**, numbered after the last one, for example `61_Weather_Card/`, with an `index.html` inside.
   Link files relative to the folder (`style.css`, `images/sun.png`), never from the root (`/style.css`).
2. **Add a thumbnail**: `thumbnails/61_Weather_Card.png`. Keep it the same shape as the others.
3. **Add its card** at the end of the `miniwebs` list in `miniweb.json`:

   ```json
   {
     "id": 61,
     "folder": "61_Weather_Card",
     "title": "Weather Card",
     "description": "One or two sentences on what it is and what it does.",
     "tech": ["html5", "css3", "javascript"]
   }
   ```

4. **Check it locally**: open the folder's `index.html` in a browser. Once pushed it goes live on CodePlay, so test first.
5. **Push.**

To change an existing site, edit its files or its entry in `miniweb.json` and push.

## `miniweb.json` fields

| Field | What it is |
|---|---|
| `intro` | The line of text at the top of CodePlay's MiniWeb page. |
| `id` | The card number shown as `#61`. Keep it unique. |
| `folder` | The site's folder name, exactly as written, including upper/lower case. |
| `title` | The card heading. |
| `description` | The card text. |
| `tech` | Icons shown on the card, as [Devicon](https://devicon.dev) names: `html5`, `css3`, `javascript`, `react`, `python` and so on. |
| `thumbnail` | *Optional.* Only needed if the image isn't `thumbnails/<folder>.png`, for example `"61_Weather_Card.jpg"`. |

Cards appear on CodePlay in the order they're listed here.

## Good to know

- **Letter case matters online.** `Image.png` and `image.png` are different files on GitHub Pages, even though Windows treats them as the same.
- **JSON is strict.** Every entry except the last needs a comma after its closing `}`, and text goes in double quotes. If CodePlay can't read the file, it keeps showing the last version it could read.
