import { createDataProvider } from "/vendor/provider.js";
import { bindWs, unbindWs } from "/vendor/ws-bindings.js";
import { announceAppointment, stopAnnouncement, supportsSpeech } from "./announcement.js";

const appointmentPanel = document.querySelector("#appointment");
const ticketNumber = document.querySelector("#ticket-number");
const patientName = document.querySelector("#patient-name");
const appointmentStatus = document.querySelector("#appointment-status");
const nextStep = document.querySelector("#next-step");
const connection = document.querySelector("#connection");
const connectionNote = document.querySelector("#connection-note");
const soundControl = document.querySelector("#sound-control");
const soundLabel = document.querySelector("#sound-label");

const POLL_INTERVAL = 2200;
const RECONNECT_DELAY = 3500;
const socketBindings = [
  { event: "open", action: "onOpen" },
  { event: "message", type: "display", action: "onDisplay" },
  { event: "close", action: "onClose" },
];

let socket;
let refreshInProgress = false;
let refreshQueued = false;
let hasLoadedSnapshot = false;
let lastSnapshot = "";
let lastCall = null;
let lastFetchFailed = false;
let audioContext;
let soundEnabled = false;

function playChime() {
  if (audioContext?.state !== "running") return;

  const start = audioContext.currentTime;
  for (const [frequency, offset] of [[523, 0], [659, 0.15]]) {
    const time = start + offset;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();

    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.001, time);
    envelope.gain.exponentialRampToValueAtTime(0.15, time + 0.03);
    envelope.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
    oscillator.connect(envelope);
    envelope.connect(audioContext.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.26);
  }
}

function renderAppointment(appointment) {
  const snapshot = JSON.stringify(appointment);
  if (hasLoadedSnapshot && lastSnapshot === snapshot) return;

  const currentCall = appointment ? `${appointment.id}:${appointment.calledAt}` : null;
  if (appointment?.status !== "Called") {
    stopAnnouncement();
  } else if (hasLoadedSnapshot && soundEnabled && currentCall !== lastCall) {
    playChime();
    announceAppointment(appointment.id);
  }

  hasLoadedSnapshot = true;
  lastSnapshot = snapshot;
  lastCall = currentCall;

  if (!appointment) {
    appointmentPanel.dataset.state = "idle";
    ticketNumber.textContent = "—";
    appointmentStatus.textContent = "Waiting";
    patientName.textContent = "No appointment called";
    nextStep.textContent = "Your number and name will appear here when it’s your turn.";
    return;
  }

  const called = appointment.status === "Called";
  appointmentPanel.dataset.state = called ? "called" : "completed";
  ticketNumber.textContent = String(appointment.id).padStart(3, "0");
  patientName.textContent = appointment.name;
  appointmentStatus.textContent = appointment.status;
  nextStep.textContent = called ? "Please proceed to the consultation room." : "Please watch for the next appointment.";
}

function showConnection() {
  const live = socket?.readyState === WebSocket.OPEN;
  connection.dataset.state = lastFetchFailed ? "offline" : live ? "live" : hasLoadedSnapshot ? "polling" : "connecting";
  connection.textContent = {
    offline: "Reconnecting",
    live: "Live updates",
    polling: "Auto-refresh",
    connecting: "Connecting",
  }[connection.dataset.state];
  connectionNote.hidden = !lastFetchFailed;
}

async function refresh() {
  // A socket message arriving mid-request queues one more read. Only the
  // API supplies snapshots, so an old fetch cannot overwrite a push update.
  if (refreshInProgress) {
    refreshQueued = true;
    return;
  }

  refreshInProgress = true;
  try {
    const provider = createDataProvider({
      inReadUrl: "/api/display",
      inFetchOptions: { cache: "no-store", signal: AbortSignal.timeout(5000) },
    });
    const { appointment } = await provider.read();
    renderAppointment(appointment);
    lastFetchFailed = false;
  } catch {
    lastFetchFailed = true;
  } finally {
    refreshInProgress = false;
    showConnection();
  }

  if (refreshQueued) {
    refreshQueued = false;
    void refresh();
  }
}

function connect() {
  const url = new URL("/ws", location.href);
  url.protocol = location.protocol === "https:" ? "wss:" : "ws:";

  socket = new WebSocket(url);
  bindWs(socket, socketBindings, {
    onOpen() {
      showConnection();
      void refresh();
    },
    onDisplay() {
      void refresh();
    },
    onClose() {
      unbindWs(socket);
      showConnection();
      setTimeout(connect, RECONNECT_DELAY);
    },
  });
}

soundControl.addEventListener("click", async () => {
  if (soundEnabled) {
    soundEnabled = false;
    stopAnnouncement();
  } else {
    try {
      audioContext ??= new AudioContext();
      await audioContext.resume();
    } catch {
      if (!supportsSpeech()) {
        soundLabel.textContent = "Sound unavailable";
        return;
      }
    }
    soundEnabled = true;
  }

  soundLabel.textContent = soundEnabled ? "Sound on" : "Enable sound";
  soundControl.setAttribute("aria-pressed", String(soundEnabled));
});

void refresh();
connect();
setInterval(() => {
  if (!refreshInProgress) void refresh();
}, POLL_INTERVAL);
