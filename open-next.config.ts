import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site is fully prerendered and never revalidates, so prerendered pages are
// served from Workers static assets. No R2 bucket or KV namespace is required.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
