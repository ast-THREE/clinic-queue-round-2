import { WebSocket, WebSocketServer } from "ws";
import { displaySnapshot } from "./appointments.js";

export default function connectDisplays() {
    const sockets = new WebSocketServer({ noServer: true, maxPayload: 4096 });

    function sendSnapshot(socket, message) {
        if (socket.readyState === WebSocket.OPEN) socket.send(message);
    }

    sockets.on("connection", socket => {
        socket.on("error", error => console.error("Display connection error:", error.message));
        try {
            sendSnapshot(socket, JSON.stringify({ type: "display", ...displaySnapshot() }));
        } catch (error) {
            console.error("Display snapshot failed:", error.message);
        }
    });

    function attach(server) {
        server.on("upgrade", (request, socket, head) => {
            if (request.url !== "/ws") {
                socket.destroy();
                return;
            }

            sockets.handleUpgrade(request, socket, head, client => {
                sockets.emit("connection", client);
            });
        });
    }

    function broadcast() {
        if (sockets.clients.size === 0) return;

        try {
            const message = JSON.stringify({ type: "display", ...displaySnapshot() });
            for (const socket of sockets.clients) sendSnapshot(socket, message);
        } catch (error) {
            // Polling clients can still recover from the stored state.
            console.error("Display broadcast failed:", error.message);
        }
    }

    return { attach, broadcast };
}
