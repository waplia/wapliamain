import app from "./app";
import { logger } from "./lib/logger";
import { bootstrap } from "./lib/bootstrap";
import { seedCms } from "./lib/seed";

// CLI mode: `pnpm seed:cms` runs the idempotent CMS importer once and exits.
// Useful for ops to refresh metadata after editing files in
// artifacts/waplia/src/data/imported/** without bouncing the server.
if (process.argv.includes("--seed-cms")) {
  seedCms()
    .then((res) => {
      logger.info({ res }, "CMS seed complete");
      process.exit(0);
    })
    .catch((err) => {
      logger.error({ err }, "CMS seed failed");
      process.exit(1);
    });
} else {
  const rawPort = process.env["PORT"];

  if (!rawPort) {
    throw new Error(
      "PORT environment variable is required but was not provided.",
    );
  }

  const port = Number(rawPort);

  if (Number.isNaN(port) || port <= 0) {
    throw new Error(`Invalid PORT value: "${rawPort}"`);
  }

  app.listen(port, async (err) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }
    logger.info({ port }, "Server listening");
    try {
      await bootstrap();
    } catch (e) {
      logger.error({ err: e }, "Bootstrap failed");
    }
  });
}
