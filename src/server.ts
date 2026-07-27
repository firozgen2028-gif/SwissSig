import { createApp } from "./app";
import { env } from "./config/env";
import { warmFeedCache } from "./services/news/warmup";
import { logger } from "./utils/logger";

const app = createApp();

app.listen(env.port, () => {
  logger.info(`SwissSig backend listening on http://localhost:${env.port}`);
  // Fills the publisher-feed cache in the background so the first request is fast.
  warmFeedCache();
});
