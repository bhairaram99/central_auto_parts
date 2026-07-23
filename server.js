// GoDaddy Node.js / PaaS entry point wrapper
import("./.output/server/index.mjs").catch((err) => {
  console.error("Failed to start server from .output/server/index.mjs:", err);
  process.exit(1);
});
