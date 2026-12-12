# Repository Guidelines

This workspace is for the B for Brahmin Tools website. Follow the conventions below and keep this guide in step with the layout and commands.

## Project Structure

The static HTML5 homepage and CSS live in `site/`. Store images and fonts in `site/assets/`. Production output is generated in `dist/`.

## Build, Test, and Development

No application dependencies are required. Run `make dev` to serve the site with Python 3, `make build` to prepare production files, and `git diff --check` to check whitespace. Run these commands from the repository root.

## Coding Style and Naming

Use the formatting defaults of the chosen stack and match nearby files when editing existing code. Prefer descriptive names that identify a page, feature, or asset. Use semantic HTML for page structure and interactive controls. Scope style changes to the affected components unless the change is intentionally site-wide.

## Testing

Once automated checks are configured, follow their file naming conventions and add regression coverage for behavior changes where practical. For visible changes, verify the affected pages at narrow and wide widths. Exercise any links, forms, or keyboard interactions touched by the change.

## Commits and Pull Requests

Open pull requests for all changes against `development`. To release, merge `development` into `main`; `.github/workflows/pages.yml` then deploys the site to GitHub Pages at <https://o1crimsor1o.github.io/>.

Use short, imperative commit subjects such as `Add the tools landing page`. Keep each pull request focused and describe the change and how you verified it. Link a related issue when one exists and include screenshots for visible changes.
