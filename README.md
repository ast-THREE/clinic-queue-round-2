# Clinic Queue browser demo

This branch publishes the [Clinic Queue preview](https://ast-three.github.io/clinic-queue-round-2/) on GitHub Pages. It uses the same registration and waiting-room screens and the same KeshavSoft form, table, table events, and data provider as the [Node.js project on main](https://github.com/ast-THREE/clinic-queue-round-2/tree/main).

Open the registration screen and waiting-room display in two tabs of the same browser. Register a fictional patient, call the appointment, and complete it. The demo stores records in IndexedDB and distributes changes across tabs through BroadcastChannel, with periodic reads as a fallback. Records survive a refresh within the same browser profile. Select **Enable sound** on the waiting-room display to hear the chime and a spoken appointment number using the included [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) recordings.

The assessed Node.js implementation runs separately from the `main` branch and uses KSchema with a JSON file and a WebSocket server. See the main README for setup and dependency details.
