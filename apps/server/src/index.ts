import { createServer } from "node:http";
import { HZ } from "@pg/game-core";
import type { ServerMessage } from "@pg/protocol";
createServer((req, res) => {
  if (req.url != "/health") {
    res.writeHead(404).end();
    return;
  }
  const clock: ServerMessage = { type: "clock", tick: 0, hz: HZ };
  res
    .writeHead(200, { "Content-Type": "application/json" })
    .end(JSON.stringify(clock));
}).listen(Number(process.env.PORT ?? 3001), "127.0.0.1");
