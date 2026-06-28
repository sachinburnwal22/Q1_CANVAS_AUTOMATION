const express = require("express");
const path = require("path");
const { WebSocketServer } = require("ws");

const app = express();

const HTTP_PORT = 4000;
const WS_PORT = 4001;

app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

function fibonacciDelay(step) {
  const fib = [1, 1, 2, 3, 5, 8];
  return Math.min(fib[step] * 1000, 8000);
}

const wss = new WebSocketServer({ port: WS_PORT });

wss.on("connection", (socket) => {
  console.log("Browser connected to WebSocket stream");

  const normalState = {
    activeCell: "A2",
    balance: 1000,
  };

  const corruptedState = {
    activeCell: "A2",
    balance: "1e+7",
  };

  const normalDelay = fibonacciDelay(0);
  const corruptedDelay = fibonacciDelay(4);

  console.log(`Applying Fibonacci WebSocket jitter delay: ${normalDelay}ms`);

  setTimeout(() => {
    socket.send(JSON.stringify(normalState));
  }, normalDelay);

  console.log(`Applying capped corrupted stream delay: ${corruptedDelay}ms`);

  setTimeout(() => {
    socket.send(JSON.stringify(corruptedState));
  }, corruptedDelay);
});

app.listen(HTTP_PORT, () => {
  console.log(`Q1 Canvas app running at http://localhost:${HTTP_PORT}`);
  console.log(`Q1 WebSocket server running at ws://localhost:${WS_PORT}`);
});
