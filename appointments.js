import { kschema } from "@keshavsoft/kschema";

function appointments() {
    return kschema.table("appointments");
}

export class AppointmentError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

function toAppointment({ pk, name, mobile, status, createdAt, calledAt, completedAt }) {
    return { id: pk, name, mobile, status, createdAt, calledAt, completedAt };
}

export function listAppointments() {
    return appointments().query.findAll().map(toAppointment);
}

export function registerAppointment(input) {
    const name = typeof input?.name === "string" ? input.name.trim() : "";
    const mobile = typeof input?.mobile === "string" ? input.mobile.trim() : "";
    const digitCount = mobile.replace(/\D/g, "").length;

    if (!name || name.length > 80 || /[\u0000-\u001f\u007f]/u.test(name)) {
        throw new AppointmentError(400, "Enter a patient name between 1 and 80 characters.");
    }

    if (mobile.length > 28 || !/^\+?[0-9 ().-]+$/.test(mobile) || digitCount < 7 || digitCount > 15) {
        throw new AppointmentError(400, "Enter a mobile number with 7 to 15 digits.");
    }

    const inserted = appointments().mutate.insertWithChecks({
        name,
        mobile,
        status: "Waiting",
        createdAt: new Date().toISOString(),
        calledAt: null,
        completedAt: null
    });

    return toAppointment(inserted);
}

export function changeStatus(id, status) {
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new AppointmentError(400, "Enter a valid appointment number.");
    }

    if (status !== "Called" && status !== "Completed") {
        throw new AppointmentError(400, "Choose Called or Completed.");
    }

    const table = appointments();
    const current = table.query.findByPk(id);
    if (!current) {
        throw new AppointmentError(404, "This appointment could not be found.");
    }

    if (current.status === status) {
        return toAppointment(current);
    }

    const nextRecord = { ...current, status };
    if (status === "Called") {
        if (current.status !== "Waiting") {
            throw new AppointmentError(409, "Only a waiting appointment can be called.");
        }

        if (table.query.findAll().some(record => record.status === "Called")) {
            throw new AppointmentError(409, "Complete the current appointment before calling another.");
        }

        nextRecord.calledAt = new Date().toISOString();
    } else {
        if (current.status !== "Called") {
            throw new AppointmentError(409, "Call the appointment before completing it.");
        }

        nextRecord.completedAt = new Date().toISOString();
    }

    return toAppointment(table.mutate.updateWithChecks(id, nextRecord));
}

export function displaySnapshot() {
    const records = appointments().query.findAll();
    const active = records.find(record => record.status === "Called");
    const mostRecent = records.reduce((latest, record) => {
        if (!record.calledAt) return latest;
        if (!latest || record.calledAt > latest.calledAt) return record;
        if (record.calledAt === latest.calledAt && record.pk > latest.pk) return record;
        return latest;
    }, null);

    const record = active ?? mostRecent;
    if (!record) return { appointment: null };

    const { pk, name, status, calledAt } = record;
    return { appointment: { id: pk, name, status, calledAt } };
}
