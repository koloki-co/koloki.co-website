# Koloki website

A dependency-free static site for [koloki.co](https://koloki.co). It is deliberately plain HTML, CSS and small progressive-enhancement JavaScript, so GitHub Pages can serve it without a build step.

## Local preview

Run `s/up`, then open [http://localhost:8000](http://localhost:8000). Pass a port to use a different one, for example `s/up 8010`.

## GitHub Pages

1. Push this repository to GitHub.
2. In GitHub, open **Settings > Pages** and select **GitHub Actions** as the source.
3. Push to `main`. The checked-in [Pages workflow](.github/workflows/pages.yml) packages the site as an artifact and deploys it. There is no `gh-pages` branch.
4. In the Pages custom-domain field, enter `koloki.co`. The committed `CNAME` file retains that setting across deployments.
5. In Cloudflare DNS, create CNAME records for `koloki.co` and `www` pointing at `<github-user>.github.io`. Keep the records DNS-only until GitHub Pages has issued its certificate; enable Cloudflare proxying afterwards only if desired.

GitHub documents the supported DNS records and verification process at <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>.
