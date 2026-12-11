import http from "node:http";
import normalizePort from "./port.js";

export default function startServer(app) {
    const port = normalizePort(process.env.PORT || 3000);
    const host = process.env.HOST || "127.0.0.1";
    const server = http.createServer(app);

    server.listen(port, host, () => {
        console.log(`Clinic Queue is running at http://${host}:${server.address().port}`);
    });

    return { server };
}
