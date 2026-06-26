const audio = document.getElementById("storySound");
const playButton = document.getElementById("playButton");
const stopButton = document.getElementById("stopButton");
const statusText = document.getElementById("status");

audio.loop = true;

function setStatus(message) {
  statusText.textContent = message;
}

async function playSound() {
  try {
    await audio.play();
    setStatus("Playing The Tavern");
  } catch (error) {
    setStatus("Tap Play again to start audio");
  }
}

function stopSound() {
  audio.pause();
  audio.currentTime = 0;
  setStatus("Stopped");
}

playButton.addEventListener("click", playSound);
stopButton.addEventListener("click", stopSound);

audio.addEventListener("ended", () => {
  audio.currentTime = 0;
  playSound();
});

audio.addEventListener("error", () => {
  setStatus("Audio could not be loaded");
});
