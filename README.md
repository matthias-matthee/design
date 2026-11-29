# Matthias Matthee | Design archive

The portfolio, photo gallery, material library and process archive for the Matthias Matthee atelier.

## Develop

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Build and verify before publishing.

```sh
npm run build
npm test
```

The production address is https://design.matthiasmatthee.com/. Review builds use PUBLIC_REVIEW=true. The full private review mounts www at the root, brand under /brand and design under /design.

## Content and assets

Edit the page records in src/data and the interactive routes in src/pages. The image provenance and rights notes are in ASSETS.md. The code licence is in LICENSE. Historical project credits link to the original publishers.

## Brand dependency

The bundled archive vendor/atelier-ui-1.0.0.tgz is the version 1.0.0 release from matthias-matthee/brand, packages/atelier-ui. The SHA-256 is `e094abdd1be8103b4e5dd50e6e449f46c7b2770e4eea7be1c459c7b0088da06a`. npm ci verifies the npm lockfile integrity before installing it.

## Deployment

The verify workflow builds, tests and uploads the static artifact for pull requests. For production, configure the Pages source as GitHub Actions, claim the site’s custom domain and enforce HTTPS. Dispatch publish-pages from an approved main revision. To roll back, revert the source change and redeploy the previous known-good build.
