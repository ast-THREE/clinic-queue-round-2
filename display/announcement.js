const synthesis = window.speechSynthesis;
const speechDelay = 450; // Give the two chime notes time to finish.
let pendingSpeech;
let currentSpeech;

export function supportsSpeech() {
  return Boolean(synthesis && typeof window.SpeechSynthesisUtterance === "function");
}

export function stopAnnouncement() {
  clearTimeout(pendingSpeech);
  pendingSpeech = undefined;
  if (currentSpeech) {
    currentSpeech = undefined;
    synthesis.cancel();
  }
}

export function announceAppointment(number) {
  if (!supportsSpeech()) return;

  stopAnnouncement();
  pendingSpeech = setTimeout(() => {
    pendingSpeech = undefined;
    const speech = new SpeechSynthesisUtterance(
      `Appointment number ${number}. Please proceed to the consultation room.`
    );
    speech.lang = "en";
    currentSpeech = speech;
    const finish = () => {
      if (currentSpeech === speech) currentSpeech = undefined;
    };
    speech.onend = finish;
    speech.onerror = finish;
    synthesis.speak(speech);
  }, speechDelay);
}
