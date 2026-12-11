import { createDataProvider as createKeshavSoftProvider } from "./provider.js";

const databaseName = "clinic-queue-round-2-demo";
const storeName = "appointments";
const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(databaseName) : null;
let databasePromise;

function openDatabase() {
    if (!databasePromise) {
        databasePromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(databaseName, 1);
            request.onupgradeneeded = () => {
                request.result.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        }).catch((error) => {
            databasePromise = undefined;
            throw error;
        });
    }
    return databasePromise;
}

function readResult(request) {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function withAppointments(mode, operation) {
    const database = await openDatabase();
    const transaction = database.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const committed = new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onabort = () => reject(transaction.error ?? new Error("Queue transaction aborted."));
    });
    try {
        const [result] = await Promise.all([
            Promise.resolve().then(() => operation(store)),
            committed,
        ]);
        return result;
    } catch (error) {
        try {
            transaction.abort();
        } catch {
            // The browser can already have aborted the transaction.
        }
        throw error;
    }
}

function invalidRequest(operation, statusCode, message) {
    return new Error(`DataProvider ${operation} failed: ${statusCode} ${message}`);
}

async function listAppointments() {
    return withAppointments("readonly", (store) => readResult(store.getAll()));
}

async function registerAppointment({ inItem }) {
    const name = typeof inItem?.name === "string" ? inItem.name.trim() : "";
    const mobile = typeof inItem?.mobile === "string" ? inItem.mobile.trim() : "";
    const digits = mobile.replace(/\D/g, "").length;

    if (!name || name.length > 80 || /[\u0000-\u001f\u007f]/u.test(name)) {
        throw invalidRequest("create", 400, "Enter a patient name between 1 and 80 characters.");
    }
    if (mobile.length > 28 || !/^\+?[0-9 ().-]+$/.test(mobile) || digits < 7 || digits > 15) {
        throw invalidRequest("create", 400, "Enter a mobile number with 7 to 15 digits.");
    }

    const record = {
        name,
        mobile,
        status: "Waiting",
        createdAt: new Date().toISOString(),
        calledAt: null,
        completedAt: null,
    };
    const id = await withAppointments("readwrite", (store) => readResult(store.add(record)));
    channel?.postMessage("queue-changed");
    return { id, ...record };
}

async function updateAppointment({ inId: id, inItem }) {
    const status = inItem?.status;
    if (!Number.isSafeInteger(id) || id < 1) {
        throw invalidRequest("update", 400, "Enter a valid appointment number.");
    }
    if (status !== "Called" && status !== "Completed") {
        throw invalidRequest("update", 400, "Choose Called or Completed.");
    }

    // Keep the active-appointment check and write in the same transaction.
    const record = await withAppointments("readwrite", async (store) => {
        const appointments = await readResult(store.getAll());
        const current = appointments.find((appointment) => appointment.id === id);
        if (!current) throw invalidRequest("update", 404, "This appointment could not be found.");
        if (current.status === status) return current;

        const updated = { ...current, status };
        if (status === "Called") {
            if (current.status !== "Waiting") {
                throw invalidRequest("update", 409, "Only a waiting appointment can be called.");
            }
            if (appointments.some((appointment) => appointment.status === "Called")) {
                throw invalidRequest("update", 409, "Complete the current appointment before calling another.");
            }
            updated.calledAt = new Date().toISOString();
        } else {
            if (current.status !== "Called") {
                throw invalidRequest("update", 409, "Call the appointment before completing it.");
            }
            updated.completedAt = new Date().toISOString();
        }

        await readResult(store.put(updated));
        return updated;
    });
    channel?.postMessage("queue-changed");
    return record;
}

async function displaySnapshot() {
    const records = await listAppointments();
    const active = records.find((record) => record.status === "Called");
    const latest = records.reduce((previous, record) => {
        if (!record.calledAt) return previous;
        if (!previous || record.calledAt > previous.calledAt) return record;
        if (record.calledAt === previous.calledAt && record.id > previous.id) return record;
        return previous;
    }, null);
    const record = active ?? latest;
    if (!record) return { appointment: null };
    const { id, name, status, calledAt } = record;
    return { appointment: { id, name, status, calledAt } };
}

export function createDataProvider(options = {}) {
    const endpoint = options.inReadUrl || options.inBaseUrl;
    if (endpoint === "/api/display") {
        return createKeshavSoftProvider({ ...options, inCustom: { read: displaySnapshot } });
    }
    if (endpoint === "/api/appointments") {
        return createKeshavSoftProvider({
            ...options,
            inCustom: {
                read: listAppointments,
                create: registerAppointment,
                update: updateAppointment,
            },
        });
    }
    return createKeshavSoftProvider(options);
}

export function subscribeToQueueChanges(callback) {
    const listener = (event) => {
        if (event.data === "queue-changed") callback();
    };
    channel?.addEventListener("message", listener);
    return () => channel?.removeEventListener("message", listener);
}
