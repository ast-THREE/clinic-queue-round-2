# Clinic Queue

Clinic Queue is a small appointment registration and notification system built for the KeshavSoft practical assessment. The front desk registers patients and calls appointments. A separate waiting-room display shows the latest call.

## Run locally

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm start
```

- Open [Registration and doctor console](http://localhost:3000/) to add a patient with a name and mobile number.
- Open [Waiting-room display](http://localhost:3000/display/) in another tab. Select **Enable sound** on that screen to hear a chime and spoken appointment number.
- Click **Call** on a waiting appointment. Both screens update with the same appointment number. Click **Complete** before calling the next patient.

The server creates `Data/appointments.json` on the first registration. Restarting the server or refreshing the display keeps the latest call. The data directory is ignored by Git. Use fictional details when demonstrating the application.

Set `PORT` to change the default port. Set `DATA_DIR` to choose a different data folder. The server listens on loopback by default. For a demo on a trusted local network, set `HOST=0.0.0.0` and open the host machine’s network address on the other display.

## How it works

1. The registration form sends the patient’s details to the Express API, which checks the name and mobile number. KSchema generates the appointment number and saves the record with the status **Waiting**.
2. The doctor console reads the records and renders the queue. The server allows **Waiting → Called → Completed**, with one active call at a time. It saves the status before notifying displays.
3. The display reads its initial state from the API and refreshes when it gets a WebSocket message. It checks the API periodically if the socket is disconnected. The display receives the appointment number, name, status, and call time. The phone number stays in the doctor API.
4. Sound is opt-in on each display. A new call plays one chime and then announces the appointment number using the included English recordings. The name stays on screen. Opening or reloading the display restores the current appointment quietly.

| Endpoint | Purpose |
| --- | --- |
| `GET /api/appointments` | List appointments for the doctor console |
| `POST /api/appointments` | Register an appointment |
| `PUT /api/appointments/:id` | Call or complete an appointment |
| `GET /api/display` | Read the current or most recently called appointment |
| `/ws` | WebSocket notifications for waiting-room displays |

The project runs as a single Node.js process with JSON file storage. The staff API has no sign-in flow and the app is intended for a local assessment demo with fictional records.

## KeshavSoft reuse

| Source | How it is used |
| --- | --- |
| [KSchema CLI 1.17.2](https://github.com/keshavsoft/kschema-cli) | Its Express template is the starting point for the app, config loader, routes, and server. The generated lockfile was rebuilt. |
| [KSchema 1.18.1](https://github.com/keshavsoft/kschema) | Schema validation, automatic primary keys, and JSON file operations. |
| [JSON to DOM Form 1.13.3](https://github.com/keshavsoft/json-to-dom-form) | Generates registration inputs and extracts submitted values. The form controls are adapted for labels, keyboard submission, and validation. |
| [JSON to DOM Table 21.1.4](https://github.com/keshavsoft/json-to-dom-table) | Renders registered appointments from API data. |
| [DOM Table Events 1.1.0](https://github.com/keshavsoft/dom-table-events) | Delegates clicks on Call and Complete to the corresponding row action. |
| [JSON to DOM Provider](https://github.com/keshavsoft/json-to-dom-provider/tree/c596bf7d1164337e59209d83b6f1b46eb930d914) | Shared browser HTTP adapter for both screens. The pinned source is served locally. |
| [WS Primitive Bindings](https://github.com/keshavsoft/ws-primitive-bindings/tree/1fde741aa49a66f0380f89b2930132b013048e3b) | Handles socket lifecycle and display messages in the browser. The pinned browser build is served locally. |

[Express](https://expressjs.com/) comes from the KSchema CLI template and serves the pages and API. [ws](https://github.com/websockets/ws) provides the Node.js WebSocket server. The browser uses its built-in Web Audio API for the chime and spoken recordings. The pages use HTML, CSS, and JavaScript.

The announcement clips were generated offline with [Kokoro-82M v1.0](https://huggingface.co/hexgrad/Kokoro-82M), using the English `af_heart` voice. Appointments 1–20 use complete recordings. Larger numbers use recordings of individual digits from the same voice. The app serves the MP3 files directly, with no speech model or service required at runtime.

## Verification

`npm test` checks the data layer with a temporary JSON file. It covers numbering, input validation, legal status changes, one active call, and the waiting-room data projection. The two screens were also exercised in Chrome, including registration by keyboard, WebSocket updates, polling fallback, sound triggering, refresh, and server restart.

## Screenshots

The screenshots show fictional appointments.

### Registration and doctor console

![Registration form and appointment queue](docs/doctor.png)

### Waiting-room display

![Waiting-room display showing the current appointment](docs/waiting-room.png)
