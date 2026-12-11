import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { kschema } from "@keshavsoft/kschema";
import config from "./config.json" with { type: "json" };

export default function loadConfig() {
    const projectRoot = fileURLToPath(new URL(".", import.meta.url));
    const DataPath = resolve(projectRoot, process.env.DATA_DIR || config.DataPath);
    const SchemaPath = resolve(projectRoot, config.SchemaPath);

    mkdirSync(DataPath, { recursive: true });
    kschema.loadConfig({ DataPath, SchemaPath });
}
