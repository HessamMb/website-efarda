# ارتباط فردا — Website

The public Persian and English website on `main` runs as a static site on GitHub Pages or in Docker. The editorial dashboard and SQLite database live on the separate `feature/posts-admin` branch.

## Static Docker deployment

Build from the repository root and serve behind a reverse proxy on the same host.

```sh
docker build --build-arg EFARDA_SITE_URL=https://www.efarda.ir -t efarda-static .
docker run -d --name efarda-static --restart unless-stopped -p 127.0.0.1:8080:80 efarda-static
curl -I http://127.0.0.1:8080/
```

Set `EFARDA_SITE_URL` to the public HTTPS origin at build time for canonical URLs. The site uses the domain root. Configure the proxy to terminate TLS and forward all paths to `127.0.0.1:8080`, preserving byte ranges for videos. Build for the target server architecture. The runtime image serves only the exported files through Nginx and requires no database, backend, or environment file. Rebuild and replace the container for content changes.

## Development

```sh
npm ci
npm run dev
```

## GitHub Pages

Pushes to `main` run the Pages workflow. To build the same export locally:

```sh
GITHUB_PAGES=true npm run build
```

The resulting `out/` directory contains both homepage languages and every article detail page. The project deploys at `/website-efarda/`.

## News

`data/news.ts` contains curated articles. `data/legacy-news.json` contains the archive imported from the former site, with dates and source references. `data/published-news.ts` combines the two collections for the homepage, the journal, company profiles and article pages. Legacy entries with missing translated body text or an illustrative cover stay in the archive data until the original material is available. Updating the static site's content requires a new build.
