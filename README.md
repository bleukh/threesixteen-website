# ThreeSixteen

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` for development.
Run `npm run build` then `npm start` for local Workers testing.

## Cloudflare Workers Builds

Connect bleukh/threesixteen-website, production branch main, root /, to
the existing threesixteen-website Worker. Use automatic dependency installation,
NODE_VERSION=24.22.3, build command `npm run build` and deploy command
`npx wrangler deploy`. Wrangler uploads out/ as static assets.
The root redirect comes from public/_redirects. Check /en, /ar and /work.png.
Keep the existing custom domain configuration in Cloudflare.

This prototype uses noindex, temporary portfolio imagery and a provisional
contact address. Review these before indexing the site.
