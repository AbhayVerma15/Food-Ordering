
const WebSocket = require("ws");
const { subscriber } = require("../shared");  

const PORT = 6001;

const wss = new WebSocket.Server({ port: PORT }, () => {
    console.log(`\nWebSocket Service running at ws://localhost:${PORT}\n`);
});

const clients = new Set();


wss.on("connection", (ws) => {
    console.log("WebSocket Client Connected");
    clients.add(ws);

    ws.on("close", () => {
        clients.delete(ws);
        console.log("WebSocket Client Disconnected");
    });

    ws.on("error", () => {
        clients.delete(ws);
        console.log("WebSocket Error — Client Removed");
    });
});

(async () => {
    try {
        await subscriber.subscribe("order_updates", (message) => {
            console.log(`ORDER EVENT (Redis → WS): ${message}`);

            for (const client of clients) {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(message);
                }
            }
        });

        await subscriber.subscribe("user_updates", (message) => {
            console.log(`USER EVENT (Redis → WS): ${message}`);

            for (const client of clients) {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(message);
                }
            }
        });

        console.log("WebSocket Service subscribed to: order_updates, user_updates");

    } catch (err) {
        console.error("Redis subscription error in WS service:", err);
    }
})();

