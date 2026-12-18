<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/allmende-light.svg">
  <img src="logo/allmende.svg" alt="Allmende" width="360">
</picture>

# Allmende

Allmende is German for the commons. This repository holds the website of the
project at https://allmende.ai.

AI is here to stay. But it is broken. The page lists what we think is wrong with
AI today and what we want to do about it. We want an open AI that is trained on
open data, runs on hardware people already own and only computes when the grid
is green.

## What is in here

The site is plain HTML, CSS and JavaScript. There is no build step and no
framework. It loads no fonts, scripts or trackers from other servers and sets no
cookies.

| File | What it does |
| --- | --- |
| `index.html` | The whole manifesto on one page |
| `impressum.html` | The legal notice (in German) |
| `style.css` | All styles |
| `main.js` | Scroll reveals, the chapter headings, the green grid chart and the random order of the people |
| `img/` | Images. `musk.webp` is a still from a public domain video, see the Impressum |
| `Dockerfile`, `nginx.conf` | The container that serves the site |

The page also works without JavaScript. Everything is then shown at once
without the animations.

## Run it locally

Open `index.html` in a browser. To test the real server setup, build the
container and open http://localhost:8080.

```bash
docker build -t allmende .
docker run --rm -p 8080:80 allmende
```

## Deployment

Coolify builds the `Dockerfile` and deploys every push to `main`. nginx serves
the files and sets the security headers, including a strict Content Security
Policy. If you add a file type or load something from another server, check the
headers in `nginx.conf` first.

The site lives at `allmende.ai`. nginx redirects `www.allmende.ai` and the older
addresses `allmende.sensationtech.com` and the misspelled `almende.sensationtech.com`
there with a 301, so old links keep working.

## Logo

You are welcome to use the logo when you write about Allmende, link to it or
announce an event. Please do not change the shapes or colours.

| File | Use it for |
| --- | --- |
| [`logo/allmende.svg`](logo/allmende.svg), [`.png`](logo/allmende.png) | Light backgrounds |
| [`logo/allmende-light.svg`](logo/allmende-light.svg), [`.png`](logo/allmende-light.png) | Dark backgrounds |
| [`logo/allmende-icon.svg`](logo/allmende-icon.svg), [`.png`](logo/allmende-icon.png) | Avatars, icons and small spaces |

The colours are green `#1d6b45`, ink `#161513` and paper `#efebe1`. On dark
backgrounds the green is `#3fa874`.

## Contributing

Issues and pull requests are welcome. Please keep the page small and free of
external resources.

## License

AGPL-3.0, see [LICENSE](LICENSE).
