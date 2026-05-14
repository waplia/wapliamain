import express, { type Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
// Same-origin via the platform path-routing proxy is the normal case
// (the public site at `/` and the API at `/api/*` share an origin), so
// CORS is mostly a safety net for direct localhost development. Restrict
// credentialed CORS to a small allow-list rather than reflecting any origin.
const ALLOWED_ORIGINS = new Set(
  (process.env.ADMIN_ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
);
const REPLIT_DEV = process.env.REPLIT_DEV_DOMAIN;
if (REPLIT_DEV) ALLOWED_ORIGINS.add(`https://${REPLIT_DEV}`);

app.use(
  cors({
    credentials: true,
    origin(origin, cb) {
      // Same-origin requests have no `Origin` header — always allow.
      if (!origin) return cb(null, true);
      if (ALLOWED_ORIGINS.has(origin)) return cb(null, true);
      return cb(null, false);
    },
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
