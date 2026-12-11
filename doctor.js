import { Form } from './vendor/form.js';
import { Table } from './vendor/table.js';
import { bindTableEvents } from './vendor/table-events.js';
import { createDataProvider } from './vendor/data-provider-demo.js';

const provider = createDataProvider({
    inBaseUrl: '/api/appointments',
    inFetchOptions: { cache: 'no-store' },
});
const formMount = document.getElementById('registration-form');
const tableMount = document.getElementById('queue-table');
const emptyState = document.getElementById('queue-empty');
const emptyTitle = document.getElementById('empty-title');
const emptyMessage = document.getElementById('empty-message');
const currentAppointment = document.getElementById('active-appointment');
const activeLabel = document.getElementById('active-label');
const queueDescription = document.getElementById('queue-description');
const registrationFeedback = document.getElementById('registration-feedback');
const queueFeedback = document.getElementById('queue-feedback');
const refreshButton = document.getElementById('refresh-queue');
const countElements = {
    Waiting: document.getElementById('waiting-count'),
    Called: document.getElementById('called-count'),
    Completed: document.getElementById('completed-count'),
};

const columns = [
    { columnName: 'ticket', label: 'Number' },
    { columnName: 'name', label: 'Patient' },
    { columnName: 'mobile', label: 'Mobile' },
    { columnName: 'status', label: 'Status' },
];
const rows = [];
const table = new Table({ data: rows, columns });
const statusOrder = { Called: 0, Waiting: 1, Completed: 2 };
let busy = false;
let hasLoaded = false;

const generatedForm = new Form({
    columns: [{ columnName: 'name' }, { columnName: 'mobile' }],
    actions: { onSubmit: registerPatient },
});
generatedForm.render({ targetContainerId: formMount.id });

const patientForm = formMount.querySelector('form');
const submitButton = formMount.querySelector('button[type="submit"]');
const nameInput = patientForm.elements.namedItem('name');
const mobileInput = patientForm.elements.namedItem('mobile');

for (const [input, labelText] of [[nameInput, 'Patient name'], [mobileInput, 'Mobile number']]) {
    patientForm.querySelector(`label[for="${input.id}"]`).textContent = labelText;
    input.required = true;
}
nameInput.placeholder = 'e.g. Mira Anand';
nameInput.autocomplete = 'name';
nameInput.maxLength = 80;
mobileInput.placeholder = 'e.g. +91 98765 43210';
mobileInput.type = 'tel';
mobileInput.autocomplete = 'tel';
mobileInput.maxLength = 28;

// Preserve the generated button ID so KeshavSoft's submit handler can read its form.
submitButton.textContent = 'Register patient';
submitButton.className = 'button button-primary';
patientForm.append(submitButton);
formMount.replaceChildren(patientForm);

patientForm.addEventListener('submit', (event) => {
    event.preventDefault();
    registerPatient(Object.fromEntries(new FormData(patientForm)));
});
refreshButton.addEventListener('click', refreshQueue);

bindTableEvents({
    container: tableMount,
    dataset: rows,
    columns,
    onRowAction(action, record) {
        if (record && (action === 'call' || action === 'complete')) {
            changeStatus(record, action === 'call' ? 'Called' : 'Completed');
        }
    },
});

function ticketNumber(id) {
    return String(id).padStart(3, '0');
}

function announce(element, message, error = false) {
    element.classList.toggle('is-error', error);
    element.textContent = message;
}

function syncControls() {
    refreshButton.disabled = busy;
    submitButton.disabled = busy || !hasLoaded;
    submitButton.textContent = busy && patientForm.classList.contains('is-registering')
        ? 'Registering…' : 'Register patient';
    const active = rows.some((record) => record.status === 'Called');
    for (const button of tableMount.querySelectorAll('button')) {
        button.disabled = busy || (active && button.dataset.action === 'call');
    }
}

function renderQueue() {
    rows.sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || a.id - b.id);
    const active = rows.find((record) => record.status === 'Called');
    for (const [status, element] of Object.entries(countElements)) {
        element.textContent = rows.filter((row) => row.status === status).length;
    }
    currentAppointment.classList.toggle('is-active', Boolean(active));
    activeLabel.textContent = active ? `#${active.ticket} · ${active.name}` : 'No patient called';
    queueDescription.textContent = active ? 'Complete the current visit to call another patient.' :
        'Call a waiting patient when the doctor is ready.';

    tableMount.hidden = rows.length === 0;
    emptyState.hidden = rows.length > 0;
    if (!rows.length) {
        emptyTitle.textContent = 'No appointments yet';
        emptyMessage.textContent = 'Registered patients will appear here.';
        return;
    }

    table.render({ targetContainerId: tableMount.id, type: 'simple', autoHookEvents: false });
    const rendered = tableMount.querySelector('table');
    rendered.setAttribute('role', 'table');
    rendered.setAttribute('aria-label', 'Appointments');
    rendered.tHead.setAttribute('role', 'rowgroup');
    rendered.tBodies[0].setAttribute('role', 'rowgroup');
    const headingRow = rendered.querySelector('thead tr');
    headingRow.setAttribute('role', 'row');
    [...headingRow.cells].forEach((heading, index) => {
        heading.textContent = columns[index].label;
        heading.scope = 'col';
        heading.setAttribute('role', 'columnheader');
    });
    const actionHeading = document.createElement('th');
    actionHeading.scope = 'col';
    actionHeading.textContent = 'Action';
    actionHeading.setAttribute('role', 'columnheader');
    headingRow.append(actionHeading);
    [...rendered.tBodies[0].rows].forEach((row, index) => {
        const record = rows[index];
        row.setAttribute('role', 'row');
        row.classList.toggle('called-row', record.status === 'Called');
        const status = document.createElement('span');
        status.className = `badge badge-${record.status.toLowerCase()}`;
        status.textContent = record.status;
        row.cells[3].replaceChildren(status);
        const actionCell = row.insertCell();
        for (const cell of row.cells) cell.setAttribute('role', 'cell');
        if (record.status === 'Completed') {
            actionCell.textContent = '—';
            return;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.action = record.status === 'Waiting' ? 'call' : 'complete';
        button.dataset.id = record.id;
        const label = record.status === 'Waiting' ? 'Call' : 'Complete';
        button.textContent = label;
        button.setAttribute('aria-label', `${label} ${record.name}, appointment ${record.ticket}`);
        button.className = `button ${record.status === 'Waiting' ? 'button-primary' : 'button-secondary'}`;
        actionCell.append(button);
    });
    syncControls();
}

function replaceRows(appointments) {
    rows.length = 0;
    for (const record of appointments) {
        rows.push({ ...record, ticket: ticketNumber(record.id) });
    }
    renderQueue();
}

function saveRow(record) {
    const index = rows.findIndex((row) => row.id === record.id);
    const updated = { ...record, ticket: ticketNumber(record.id) };
    if (index === -1) rows.push(updated);
    else rows[index] = updated;
    renderQueue();
}

async function refreshQueue() {
    if (busy) return;
    busy = true;
    syncControls();
    announce(queueFeedback, 'Refreshing appointments…');
    try {
        replaceRows(await provider.read());
        hasLoaded = true;
        announce(queueFeedback, '');
    } catch {
        announce(queueFeedback, 'Could not load appointments. Select Refresh to try again.', true);
        if (!hasLoaded) {
            activeLabel.textContent = 'Queue unavailable';
            emptyTitle.textContent = 'Queue unavailable';
            emptyMessage.textContent = '';
        }
    } finally {
        busy = false;
        syncControls();
    }
}

async function registerPatient(fields) {
    if (busy || !hasLoaded || !patientForm.reportValidity()) return;
    const patient = { name: fields.name.trim(), mobile: fields.mobile.trim() };
    if (!patient.name || !patient.mobile) {
        announce(registrationFeedback, 'Enter a patient name and mobile number.', true);
        return;
    }
    busy = true;
    patientForm.classList.add('is-registering');
    syncControls();
    announce(registrationFeedback, '');

    try {
        const record = await provider.create({ inItem: patient });
        saveRow(record);
        patientForm.reset();
        announce(registrationFeedback, `Appointment #${ticketNumber(record.id)} registered.`);
        nameInput.focus();
    } catch (error) {
        const message = /failed: (400|422)\b/.test(error.message)
            ? 'Check the patient name and mobile number, then try again.'
            : 'Could not register the patient. Check the queue before trying again.';
        announce(registrationFeedback, message, true);
    } finally {
        busy = false;
        patientForm.classList.remove('is-registering');
        syncControls();
    }
}

async function changeStatus(record, status) {
    if (busy) return;
    busy = true;
    syncControls();
    announce(queueFeedback, '');
    try {
        const changed = await provider.update({ inId: record.id, inItem: { status } });
        saveRow(changed);
        announce(queueFeedback, `Appointment #${ticketNumber(changed.id)} ${changed.status.toLowerCase()}.`);
    } catch (error) {
        if (/failed: (404|409)\b/.test(error.message)) {
            try {
                replaceRows(await provider.read());
            } catch {
                announce(queueFeedback, 'Could not refresh the queue. Select Refresh to try again.', true);
                return;
            }
            announce(queueFeedback, 'The queue changed. Check the latest status before continuing.', true);
        } else {
            announce(queueFeedback, 'Could not update this appointment. Check the queue and try again.', true);
        }
    } finally {
        busy = false;
        syncControls();
        const sameRecordButton = tableMount.querySelector(`button[data-id="${record.id}"]:not(:disabled)`);
        const nextButton = tableMount.querySelector('button:not(:disabled)');
        (sameRecordButton ?? nextButton ?? refreshButton).focus();
    }
}

refreshQueue();
