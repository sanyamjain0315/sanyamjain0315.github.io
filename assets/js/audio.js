(() => {
  const button = document.getElementById('startup-sound');
  const sound = new Audio('assets/audio/windows-7-startup.mp3');
  sound.volume = 0.65;

  async function play() {
    try {
      await sound.play();
      button.hidden = true;
    } catch (error) {
      if (error.name === 'NotAllowedError') {
        // On a direct visit most browsers require a gesture for audible media.
        button.hidden = false;
      } else {
        button.textContent = 'Sound unavailable';
        button.disabled = true;
        button.hidden = false;
      }
    }
  }
  button.onclick = play;
  play();
})();
