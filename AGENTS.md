# Repository Guidelines

This workspace is for the B for Brahmin Tools website. It is awaiting its first website implementation. Follow the conventions below when adding the initial files, then update this guide with the layout and commands contributors can verify.

## Project Structure

Keep related pages, components, and styles together using the conventions of the chosen framework. Store images, fonts, and other site assets in the framework's designated asset directory. Create a dedicated directory only when there are files to put in it. Document the local entry point and the locations of source files, assets, and tests in the README when the site is scaffolded.

## Build, Test, and Development

Build, test, and development commands are pending the initial scaffold. In the first implementation, document how to install dependencies, start the local development server, build the production site, and run any configured checks. Run the documented commands from the repository root before submitting changes.

## Coding Style and Naming

Use the formatting defaults of the chosen stack and match nearby files when editing existing code. Prefer descriptive names that identify a page, feature, or asset. Use semantic HTML for page structure and interactive controls. Scope style changes to the affected components unless the change is intentionally site-wide.

## Testing

Once automated checks are configured, follow their file naming conventions and add regression coverage for behavior changes where practical. For visible changes, verify the affected pages at narrow and wide widths. Exercise any links, forms, or keyboard interactions touched by the change.

## Commits and Pull Requests

Open pull requests for all changes against `development`. Promote `development` to production when it is ready for release.

Use short, imperative commit subjects such as `Add the tools landing page`. Keep each pull request focused and describe the change and how you verified it. Link a related issue when one exists and include screenshots for visible changes.
