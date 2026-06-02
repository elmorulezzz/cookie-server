import { Hono } from "hono";
import { auth } from "./auth"; // path to your auth file

const app = new Hono();

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

export default {
  port: 3000,
  fetch: app.fetch,
};
