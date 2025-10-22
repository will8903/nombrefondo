const audio = document.getElementById("audioFondo");
const btnAudio = document.getElementById("btnAudio");
const icon = btnAudio.querySelector("i");

btnAudio.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    icon.classList.replace("fa-play", "fa-pause");
  } else {
    audio.pause();
    icon.classList.replace("fa-pause", "fa-play");
  }
});