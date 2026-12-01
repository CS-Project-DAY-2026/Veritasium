import * as THREE from 'three';

export class Loop {
  constructor(onTick, onError) {
    this.onTick = onTick;
    this.onError = onError;
    this.clock = new THREE.Clock();
    this.running = false;
    this._rafId = null;
    this._step = this._step.bind(this);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    this._rafId = requestAnimationFrame(this._step);
  }

  stop() {
    this.running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  _step() {
    if (!this.running) return;
    try {
      const delta = Math.min(this.clock.getDelta(), 0.1);
      const elapsed = this.clock.getElapsedTime();
      this.onTick(delta, elapsed);
      this._rafId = requestAnimationFrame(this._step);
    } catch (err) {
      this.stop();
      if (this.onError) this.onError(err);
    }
  }
}