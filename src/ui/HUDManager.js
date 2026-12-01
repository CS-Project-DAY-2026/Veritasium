export class HUDManager {
  constructor() {
    this.overlay = document.getElementById('screen-overlay');
    this.panel = this.overlay.querySelector('.panel');
    this.statusMessage = document.getElementById('status-message');
    this.startBtn = document.getElementById('start-btn');

    this.hud = document.getElementById('hud');
    this.crosshair = document.getElementById('crosshair');
    this.interactPrompt = document.getElementById('interact-prompt');
    this.interactLabel = document.getElementById('interact-label');
    this.feedbackBanner = document.getElementById('feedback-banner');
    this.audioToggleBtn = document.getElementById('audio-toggle-btn');
  }

  showReady(onEnter) {
    this.statusMessage.textContent =
      '3D Engine Ready. Truth Bureau Plaza test environment loaded (3 playable cases registered, 2 locked).';
    this.startBtn.hidden = false;
    this.startBtn.onclick = () => {
      this.overlay.hidden = true;
      this.hud.hidden = false;
      onEnter();
    };
    this.startBtn.focus();
  }

  showError(title, details) {
    this.overlay.hidden = false;
    this.hud.hidden = true;
    this.panel.classList.add('error');
    this.startBtn.hidden = true;
    this.statusMessage.innerHTML = `<strong>${title}:</strong> ${details}`;
  }

  setHoveredInteractable(metadata) {
    if (metadata) {
      this.crosshair.classList.add('hovered');
      this.interactLabel.textContent = metadata.label;
      this.interactPrompt.hidden = false;
    } else {
      this.crosshair.classList.remove('hovered');
      this.interactPrompt.hidden = true;
    }
  }

  setFeedback(text) {
    this.feedbackBanner.textContent = text;
  }

  bindAudioToggle(onToggle) {
    this.audioToggleBtn.addEventListener('click', () => {
      const isEnabled = onToggle();
      this.audioToggleBtn.textContent = isEnabled ? 'Audio: On' : 'Audio: Off';
      this.audioToggleBtn.setAttribute('aria-pressed', String(isEnabled));
    });
  }
}