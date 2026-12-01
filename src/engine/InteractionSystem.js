import * as THREE from 'three';

export class InteractionSystem {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 14;
    this.centerNDC = new THREE.Vector2(0, 0);

    this.interactables = [];
    this.hoveredObject = null;
    this.onHoverChange = null;
    this.onInteract = null;

    this.pointerDownPos = { x: 0, y: 0 };
    this._bindClick();
  }

  register(mesh, metadata) {
    mesh.userData.interactable = metadata;
    this.interactables.push(mesh);
  }

  clear() {
    this.interactables = [];
    this.hoveredObject = null;
  }

  _bindClick() {
    this.domElement.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    this.domElement.addEventListener('pointerup', (e) => {
      const moved = Math.hypot(
        e.clientX - this.pointerDownPos.x,
        e.clientY - this.pointerDownPos.y
      );
      // Trigger click only if user did not drag the camera
      if (moved < 6 && this.hoveredObject && this.onInteract) {
        this.onInteract(this.hoveredObject.userData.interactable, this.hoveredObject);
      }
    });
  }

  update() {
    this.raycaster.setFromCamera(this.centerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    const hitMesh = hits.length > 0 ? hits[0].object : null;

    if (hitMesh !== this.hoveredObject) {
      this.hoveredObject = hitMesh;
      if (this.onHoverChange) {
        this.onHoverChange(hitMesh ? hitMesh.userData.interactable : null);
      }
    }
  }
}