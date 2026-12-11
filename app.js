import express from "express";

import loadConfig from "./configLoader.js";
import setupRoutes from "./routes.js";
import startServer from "./server.js";
import connectDisplays from "./displaySocket.js";

loadConfig();

const app = express();
app.disable("x-powered-by");

const notifyDisplays = connectDisplays();
setupRoutes(app, notifyDisplays.broadcast);

const { server } = startServer(app);
notifyDisplays.attach(server);
