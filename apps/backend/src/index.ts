import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { OpenAPIHandler } from "@orpc/openapi/fetch";
import {
  RequestHeadersPlugin,
  ResponseHeadersPlugin,
} from "@orpc/server/plugins";
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import { auth } from "./auth";
import { config } from "./config";
import { router } from "./router";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: (origin) => {
      const url = new URL(origin);
      const shouldAllow =
        url.hostname === "localhost" || url.hostname === "127.0.0.1";
      if (shouldAllow) {
        return url.origin;
      }
      return null;
    },
    credentials: true,
  }),
);

app.on(["GET", "POST"], "/api/auth/**", (c) => {
  return auth.handler(c.req.raw);
});

const openapiHandler = new OpenAPIHandler(router, {
  plugins: [new RequestHeadersPlugin(), new ResponseHeadersPlugin()],
});

const docsHandler = new OpenAPIHandler(router, {
  plugins: [
    new OpenAPIReferencePlugin({
      docsProvider: "scalar",
      schemaConverters: [new ZodToJsonSchemaConverter()],
      specGenerateOptions: {
        info: {
          title: "Penguin Unistats API",
          version: "1.0.0",
          description: "API for Penguin Unistats application",
        },
        servers: [{ url: "/api" }],
      },
    }),
  ],
});

app.all("/api/*", async (c) => {
  const { matched, response } = await openapiHandler.handle(c.req.raw, {
    prefix: "/api",
    context: {},
  });
  return matched ? response : new Response("Not found", { status: 404 });
});

app.all("/docs/*", async (c) => {
  const { matched, response } = await docsHandler.handle(c.req.raw, {
    prefix: "/docs",
    context: {},
  });
  return matched ? response : new Response("Not found", { status: 404 });
});

app.get("/docs", (c) => c.redirect("/docs/reference"));

app.get("/", (c) => {
  return c.json({ message: "Penguin Unistats API" });
});

console.log(`Server running on http://localhost:${config.port}`);

serve({
  fetch: app.fetch,
  port: config.port,
});
