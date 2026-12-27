# Marquee

Movie discovery and film logging in a single HTML file, with an editorial cinema-magazine look. No framework, no build step, no sign-up.

[![Watch the 20-second demo](docs/demo.jpg)](docs/demo.mp4)

**[Watch the 20-second demo](docs/demo.mp4)**

![Releases view (sample data)](docs/releases.png)

## Features

- **Releases** by month and year, plus an "Upcoming & This Month" spotlight
- **Search** across the TMDB catalogue
- **Film details**: synopsis, director, cast, TMDB score, and optional IMDb, Rotten Tomatoes and Metacritic ratings via OMDb
- **Personal log**: watched, watchlist, likes, half-star ratings, dates and notes
- **Stats** with JSON export and import
- **Sample data** when no API key is available

![My Log view (sample data)](docs/log.png)

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fakkibaghel07%2Fmarquee&env=TMDB_API_KEY&envDescription=TMDB%20v3%20API%20key)

Or import the repository at [vercel.com/new](https://vercel.com/new) with the "Other" framework preset. Then add these environment variables and redeploy:

| Variable | Required | Where to get it |
|---|---|---|
| `TMDB_API_KEY` | Yes | [TMDB API settings](https://www.themoviedb.org/settings/api), "API Key (v3 auth)" |
| `OMDB_API_KEY` | No | [OMDb](https://www.omdbapi.com/apikey.aspx), free tier 1,000 requests a day |

Visitors need no keys. The browser calls `/api/proxy`, which adds the keys on the server.

## Run locally

- **Sample data or your own key:** open `index.html` in a browser. Keys entered under Settings stay in that browser.
- **With the server function:** copy `.env.example` to `.env.local`, fill it in, then run `npx vercel dev`.

## How it works

| Path | Purpose |
|---|---|
| `index.html` | The whole interface: markup, styles and script |
| `api/proxy.js` | Vercel function that forwards allowed TMDB and OMDb requests |
| `scripts/check.js` | Syntax and secret checks, also run by GitHub Actions |

Watchlist and log data live in the visitor's `localStorage`. Nothing is stored on a server.

## Limitations

- The proxy is public, so anyone who finds your site can use your API allowance. Cached responses reduce repeat calls.
- Tailwind is loaded from its CDN, which Tailwind recommends against for high-traffic production sites.

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Optional ratings come from [OMDb](https://www.omdbapi.com/). Intended for non-commercial use.

## License

[MIT](LICENSE). The license covers this code, not movie data or artwork from TMDB or OMDb.
