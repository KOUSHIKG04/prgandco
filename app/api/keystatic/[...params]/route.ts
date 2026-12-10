import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@/keystatic.config";
import { editorEnabled } from "@/lib/keystatic";

// Created on first request: GitHub mode reads its secrets at runtime, not at build.
let handlers: ReturnType<typeof makeRouteHandler> | undefined;

function handle(req: Request) {
  if (!editorEnabled) return new Response("Not Found", { status: 404 });
  handlers ??= makeRouteHandler({ config });
  return req.method === "POST" ? handlers.POST(req) : handlers.GET(req);
}

export { handle as GET, handle as POST };
