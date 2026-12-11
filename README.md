# 007575.xyz

A static sitemap for projects I host on `*.007575.xyz` subdomains. Pure HTML, CSS & JS: no build step, no framework, no tracking.

## Files

| File          | Purpose                                            |
| ------------- | -------------------------------------------------- |
| `index.html`  | Page markup                                        |
| `styles.css`  | All styling. Same design system as Lost Docs       |
| `projects.js` | **The data** — edit this to add/remove projects    |
| `script.js`   | Project grid, search, tag filters, stats, latest Lost Docs articles |

## Adding a project

Open `projects.js` and add a block to the list:

```js
{
  subdomain: "myapp",                 // → myapp.007575.xyz
  name: "My App",
  tagline: "One line about it.",
  tags: ["web", "tool"],              // powers the filter chips
  status: "live",                      // "live" | "wip" | "paused"
  accent: "#6c8cff",                  // optional card tint
  emoji: "🚀",                         // optional icon
}
```

The URL is built automatically as `https://<subdomain>.007575.xyz`.

## Run locally

Just open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Features

- 🔍 Live search (press `/` to focus, `Esc` to clear)
- 🏷️ Tag filtering
- 📱 Responsive grid
- ♿ Respects `prefers-reduced-motion`

## Design system

Shared with Lost Docs (`article.007575.xyz`, repo `lost-docs`): ink `#101615` masthead and footer, white canvas, teal `#007575` section mastheads, one highlighter `#e8f26a`. Fonts: Bricolage Grotesque (headlines), Hanken Grotesk (text and UI), JetBrains Mono (terminal and code), loaded from Google Fonts. Square corners everywhere. When you change tokens here, change them in Lost Docs (`src/app/globals.css`) too.

## Links to Lost Docs

- Header nav has **Articles**, the footer has all four topics and the RSS feed, and every page head has the RSS `alternate` link.
- The "Articles" section on the home page always shows static topic links (crawlable). `script.js` also fetches `https://article.007575.xyz/rss.xml` and lists the 3 newest articles if the feed loads. Failure is silent.
- The notes under `notes/` are short versions of the first Lost Docs articles. Once those are published, link each note to its longer version.
