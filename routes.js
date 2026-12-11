import { fileURLToPath } from "node:url";
import express from "express";
import {
    AppointmentError, changeStatus, displaySnapshot, listAppointments, registerAppointment
} from "./appointments.js";

const assets = {
    "form.js": "json-to-dom-form/docs/dist/v13/min.js",
    "table.js": "json-to-dom-table/docs/dist/v21/min.js",
    "table-events.js": "dom-table-events/docs/dist/min.js"
};

export default function setupRoutes(app, broadcast) {
    for (const [name, asset] of Object.entries(assets)) {
        const file = fileURLToPath(new URL(`./node_modules/${asset}`, import.meta.url));
        app.get(`/vendor/${name}`, (_request, response) => response.sendFile(file));
    }

    const api = express.Router();
    api.use((_request, response, next) => {
        response.set("Cache-Control", "no-store");
        next();
    });
    api.use(express.json({ limit: "8kb" }));

    api.get("/appointments", (_request, response) => response.json(listAppointments()));
    api.post("/appointments", (request, response) => {
        response.status(201).json(registerAppointment(request.body));
    });
    api.put("/appointments/:id", (request, response) => {
        const id = /^\d+$/.test(request.params.id) ? Number(request.params.id) : NaN;
        const record = changeStatus(id, request.body?.status);
        broadcast();
        response.json(record);
    });
    api.get("/display", (_request, response) => response.json(displaySnapshot()));
    api.use((_request, response) => response.status(404).json({ message: "API route not found." }));

    api.use((error, _request, response, next) => {
        if (response.headersSent) return next(error);
        if (error instanceof AppointmentError) {
            return response.status(error.statusCode).json({ message: error.message });
        }

        if (error.type === "entity.parse.failed") {
            return response.status(400).json({ message: "Send a valid JSON request." });
        }

        if (error.type === "entity.too.large") {
            return response.status(413).json({ message: "The request is too large." });
        }

        console.error(error);
        return response.status(500).json({ message: "Unable to access the appointment data. Try again." });
    });

    app.use("/api", api);
    app.use(express.static(fileURLToPath(new URL("./Public/", import.meta.url))));
}
