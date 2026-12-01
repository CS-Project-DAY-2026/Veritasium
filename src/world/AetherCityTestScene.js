import * as THREE from 'three';

export class AetherCityTestScene {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1324);
    this.scene.fog = new THREE.FogExp2(0x0b1324, 0.018);

    this.beacon = null;
    this.beaconRing = null;
  }

  build(interactionSystem) {
    this._setupLighting();
    this._buildPlazaGround();
    this._buildTruthBureauFacade();
    this._buildAetherCitySkyline();
    this._buildDiagnosticBeacon(interactionSystem);
    return this.scene;
  }

  _setupLighting() {
    const hemiLight = new THREE.HemisphereLight(0x7dd3fc, 0x1e293b, 0.85);
    hemiLight.position.set(0, 30, 0);
    this.scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
    dirLight.position.set(14, 24, 16);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 75;
    const d = 22;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    this.scene.add(dirLight);
  }

  _buildPlazaGround() {
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x162033,
      roughness: 0.75,
      metalness: 0.2
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const grid = new THREE.GridHelper(40, 20, 0x38bdf8, 0x1e293b);
    grid.position.y = 0.01;
    this.scene.add(grid);
  }

  _buildTruthBureauFacade() {
    const bureauGroup = new THREE.Group();

    const mainHall = new THREE.Mesh(
      new THREE.BoxGeometry(14, 7, 5),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.35 })
    );
    mainHall.position.set(0, 3.5, -12);
    mainHall.castShadow = true;
    mainHall.receiveShadow = true;
    bureauGroup.add(mainHall);

    // Glowing cyan architectural trim strip
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(14.2, 0.22, 5.2),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 1.4
      })
    );
    trim.position.set(0, 6.2, -12);
    bureauGroup.add(trim);

    this.scene.add(bureauGroup);
  }

  _buildAetherCitySkyline() {
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.65,
      metalness: 0.4
    });

    const towers = [
      [-26, 16, -24, 8, 32, 8],
      [26, 20, -22, 9, 40, 9],
      [-28, 12, 10, 7, 24, 7],
      [28, 14, 12, 8, 28, 8],
      [0, 22, -34, 12, 44, 10]
    ];

    towers.forEach(([x, y, z, w, h, d]) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), towerMat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
    });
  }

  _buildDiagnosticBeacon(interactionSystem) {
    // Pedestal base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.05, 0.9, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.6 })
    );
    base.position.set(0, 0.45, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    this.scene.add(base);

    // Interactive rotating 3D node
    this.beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0369a1,
        emissiveIntensity: 1.1,
        roughness: 0.25
      })
    );
    this.beacon.position.set(0, 1.65, 0);
    this.beacon.castShadow = true;
    this.scene.add(this.beacon);

    this.beaconRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.04, 12, 36),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7 })
    );
    this.beaconRing.position.set(0, 1.65, 0);
    this.beaconRing.rotation.x = Math.PI / 2;
    this.scene.add(this.beaconRing);

    interactionSystem.register(this.beacon, {
      id: 'TRUTH_BUREAU_BEACON',
      label: 'Click to Ping Truth Bureau Beacon (3D Raycast Test)'
    });
  }

  update(elapsed) {
    if (this.beacon) {
      this.beacon.rotation.y = elapsed * 0.9;
      this.beacon.position.y = 1.65 + Math.sin(elapsed * 2.2) * 0.08;
    }
    if (this.beaconRing) {
      this.beaconRing.rotation.z = -elapsed * 0.6;
    }
  }
}