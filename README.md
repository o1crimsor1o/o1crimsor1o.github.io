# B for Brahmin Tools website

The HTML5 homepage introduces the B for Brahmin toolkit for Fallout 76 and links to the tools' GitHub releases and installation guides. B for Bundle has no release yet, so its card links to the repository and its build guide. Release links may require access to the corresponding GitHub repository.

## Develop locally

Install Make and Python 3 if they are missing. The website has no package dependencies.

- Run `make dev` from the repository root and open `http://127.0.0.1:8000/`.
- Run `make build` to copy the production site to `dist/`. Serve that directory with any static web host. For a clean production package after deleting or renaming source files, build into an empty `dist/` directory.
- Run `git diff --check` to check whitespace. No automated test suite is configured. Smoke-test at narrow and wide browser widths, tab through the navigation, and check each release and installation link.

## Source and assets

- `site/index.html` contains the homepage, navigation, and release links.
- `site/styles.css` defines the responsive layout and typography.
- `site/screenshots.js` opens the tool screenshots in a viewer. The images are in `site/assets/screenshots/`.
- `site/assets/` contains the badge and web exports of the cargo artwork from the B for Brahmin branding repository (`70b1417`), with the Fira Sans Condensed font and its license.

## Deploy

The site is live at <https://o1crimsor1o.github.io/>. Pushing to `main` runs `.github/workflows/pages.yml`, which builds `dist/` and publishes it to GitHub Pages. To redeploy without a change, run the workflow manually from the Actions tab.

Open pull requests against `development`. To release, merge `development` into `main`.
