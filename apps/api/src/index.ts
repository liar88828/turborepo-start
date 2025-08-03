import { log } from "@repo/logger";
import { createServer } from "./server";

const port = process.env.PORT || 5001;
const server = createServer();

server.listen( port, () =>
{
  console.log(`API server is running on http://localhost:${port}`);
  // log(`api running on ${port}`);
});
