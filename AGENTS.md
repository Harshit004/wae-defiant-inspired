# Project Agent Guidelines

## Local & Figma Images → Cloudflare Images CDN

- **Account ID**: `6bc6fd6a9c6b14d140929275fa7745b4` (override via `CF_ACCOUNT_ID` in `.env.local`)
- **Token**: `CF_IMAGES_TOKEN` in `.env.local` (never commit secrets)
- **Manifest**: `data/images.json` (import in components via `@/data/images.json`)
- **Default variant**: `public`

When a task uses a local raster image or pulls a raster asset from Figma that should be served via CDN:

1. If pulling from Figma (`figma` MCP), download raster assets into `.figma-tmp/` (gitignored). Keep small UI `<svg>` icons local/inline unless instructed otherwise.
2. Upload the file by running:
   ```bash
   ./scripts/cdn-image.sh <local-path> [custom-id]
   ```
   Never inline the multipart upload request or base64-encode images into MCP tools.
3. Read the URL from stdout. If stdout starts with `ERROR:`, stop and report the error.
4. Record the `"<asset-key>": "<returned-url>"` mapping in `data/images.json` and import from `@/data/images.json` instead of hardcoding CDN URLs in components.
5. Never fabricate an `imagedelivery.net` URL — only use URLs returned by `./scripts/cdn-image.sh`.
6. Remove temporary files from `.figma-tmp/` after recording the CDN URL in `data/images.json`.
