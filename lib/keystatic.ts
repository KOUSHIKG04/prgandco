import config from "@/keystatic.config";

/**
 * The editor is available in development (local files) and in production only
 * in GitHub mode, where GitHub login protects it. A production build in local
 * mode would otherwise expose an unauthenticated file-writing endpoint.
 */
export const editorEnabled = process.env.NODE_ENV === "development" || config.storage.kind === "github";
