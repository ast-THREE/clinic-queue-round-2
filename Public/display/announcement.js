const fullRecordingLimit = 20;
const chimeDuration = 0.45;
const clipGap = 0.08;
let activeAnnouncement;

function recordingNames(number) {
  if (number <= fullRecordingLimit) return [`call-${number}`];
  return ["intro", ...String(number), "direction"];
}

async function loadRecording(audioContext, name) {
  const response = await fetch(new URL(`./audio/${name}.mp3`, import.meta.url));
  if (!response.ok) throw new Error(`Could not load announcement recording ${name}.`);
  return audioContext.decodeAudioData(await response.arrayBuffer());
}

export function stopAnnouncement() {
  const previous = activeAnnouncement;
  activeAnnouncement = undefined;
  for (const source of previous?.sources ?? []) source.stop();
}

export async function announceAppointment(audioContext, number) {
  stopAnnouncement();
  if (audioContext?.state !== "running" || !Number.isSafeInteger(number) || number < 1) return;

  const announcement = { sources: new Set() };
  activeAnnouncement = announcement;
  const playAfter = audioContext.currentTime + chimeDuration;

  try {
    const clips = await Promise.all(recordingNames(number).map(name => loadRecording(audioContext, name)));
    if (activeAnnouncement !== announcement) return;

    let startAt = Math.max(playAfter, audioContext.currentTime);
    for (const clip of clips) {
      const source = audioContext.createBufferSource();
      source.buffer = clip;
      source.connect(audioContext.destination);
      source.onended = () => {
        announcement.sources.delete(source);
        source.disconnect();
        if (activeAnnouncement === announcement && announcement.sources.size === 0) {
          activeAnnouncement = undefined;
        }
      };
      source.start(startAt);
      announcement.sources.add(source);
      startAt += clip.duration + clipGap;
    }
  } catch (error) {
    if (activeAnnouncement === announcement) {
      stopAnnouncement();
      console.warn("Could not play the spoken appointment announcement.", error);
    }
  }
}
