import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import loadConfig from "../configLoader.js";
import {
    changeStatus, displaySnapshot, listAppointments, registerAppointment
} from "../appointments.js";

test("persists the queue, enforces transitions, and limits the display data", () => {
    const directory = mkdtempSync(join(tmpdir(), "clinic-queue-test-"));
    const previous = process.env.DATA_DIR;
    process.env.DATA_DIR = directory;

    try {
        loadConfig();
        assert.deepEqual(displaySnapshot(), { appointment: null });
        assert.throws(() => registerAppointment({ name: "Pat", mobile: "123" }), { statusCode: 400 });
        assert.throws(() => changeStatus(10, "Called"), { statusCode: 404 });

        const first = registerAppointment({ name: "Maya", mobile: "0987654321" });
        const second = registerAppointment({ name: "Arjun", mobile: "+1 202 555 0102" });
        assert.deepEqual(listAppointments().map(record => record.id), [1, 2]);
        assert.equal(first.mobile, "0987654321");
        assert.throws(() => changeStatus(second.id, "Completed"), { statusCode: 409 });

        const called = changeStatus(second.id, "Called");
        assert.deepEqual(displaySnapshot(), {
            appointment: { id: 2, name: "Arjun", status: "Called", calledAt: called.calledAt }
        });
        assert.equal(changeStatus(second.id, "Called").calledAt, called.calledAt);
        assert.throws(() => changeStatus(first.id, "Called"), { statusCode: 409 });

        changeStatus(second.id, "Completed");
        assert.equal(displaySnapshot().appointment.status, "Completed");
        assert.throws(() => changeStatus(second.id, "Called"), { statusCode: 409 });
        changeStatus(first.id, "Called");
        assert.equal(displaySnapshot().appointment.id, first.id);

        const stored = JSON.parse(readFileSync(join(directory, "appointments.json"), "utf8"));
        assert.deepEqual(stored.map(record => record.status), ["Called", "Completed"]);
    } finally {
        if (previous === undefined) delete process.env.DATA_DIR;
        else process.env.DATA_DIR = previous;
        rmSync(directory, { recursive: true, force: true });
    }
});
