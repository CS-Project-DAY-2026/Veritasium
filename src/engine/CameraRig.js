import * as THREE from 'three';

export class CameraRig {
  constructor(domElement) {
    this.domElement = domElement;
    this.camera = new THREE.PerspectiveCamera(
      65,
      window.innerWidth / window.innerHeight,
      0.1,
      250
    );
    this.camera.position.set(0, 1.7, 10);
    this.camera.rotation.order = 'YXZ';

    this.yaw = 0;
    this.pitch = -0.04;
    this.moveSpeed = 6.5;
    this.keys = new Set();
    this.isDragging = false;
    this.lastPointer = { x: 0, y: 0 };

    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => this.keys.add(e.code));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));

    this.domElement.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointerup', () => {
      this.isDragging = false;
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer = { x: e.clientX, y: e.clientY };

      this.yaw -= dx * 0.003;
      this.pitch = THREE.MathUtils.clamp(
        this.pitch - dy * 0.003,
        -Math.PI / 2.4,
        Math.PI / 2.4
      );
    });
  }

  update(delta) {
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const velocity = new THREE.Vector3();

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) velocity.add(forward);
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) velocity.sub(forward);
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) velocity.add(right);
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) velocity.sub(right);

    if (velocity.lengthSq() > 0) {
      velocity.normalize().multiplyScalar(this.moveSpeed * delta);
      this.camera.position.add(velocity);
      // Keep player inside the 36x36m test plaza
      this.camera.position.x = THREE.MathUtils.clamp(this.camera.position.x, -17, 17);
      this.camera.position.z = THREE.MathUtils.clamp(this.camera.position.z, -17, 17);
    }
  }
}