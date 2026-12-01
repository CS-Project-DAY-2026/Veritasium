import { Renderer } from './engine/Renderer.js';
import { CameraRig } from './engine/CameraRig.js';
import { InteractionSystem } from './engine/InteractionSystem.js';
import { Loop } from './engine/Loop.js';
import { AetherCityTestScene } from './world/AetherCityTestScene.js';
import { AudioManager } from './systems/AudioManager.js';
import { NavigationManager } from './systems/NavigationManager.js';
import { CASES_REGISTRY } from './data/casesRegistry.js';
import { HUDManager } from './ui/HUDManager.js';

function bootstrap() {
  const hud = new HUDManager();
  const canvas = document.getElementById('game-canvas');

  if (!canvas) {
    hud.showError('Startup Failure', '3D viewport canvas element was not found.');
    return;
  }

  try {
    const cameraRig = new CameraRig(canvas);
    const renderer = new Renderer(canvas, cameraRig.camera);
    renderer.init();

    const interactionSystem = new InteractionSystem(cameraRig.camera, canvas);
    const audioManager = new AudioManager();
    const navManager = new NavigationManager();
    const testWorld = new AetherCityTestScene();
    const scene = testWorld.build(interactionSystem);

    let pingCount = 0;

    interactionSystem.onHoverChange = (metadata) => {
      hud.setHoveredInteractable(metadata);
    };

    interactionSystem.onInteract = (metadata) => {
      if (metadata.id === 'TRUTH_BUREAU_BEACON') {
        pingCount += 1;
        audioManager.playPing();
        const playableCount = CASES_REGISTRY.filter((c) => c.status === 'playable').length;
        const lockedCount = CASES_REGISTRY.filter((c) => c.status === 'locked').length;
        hud.setFeedback(
          `Beacon Ping #${pingCount} verified in ${navManager.currentZone} — Registry: ${playableCount} playable cases, ${lockedCount} locked.`
        );
      }
    };

    hud.bindAudioToggle(() => audioManager.toggle());

    const loop = new Loop(
      (delta, elapsed) => {
        cameraRig.update(delta);
        testWorld.update(elapsed);
        interactionSystem.update();
        renderer.render(scene);
      },
      (runtimeErr) => {
        hud.showError('3D Runtime Error', runtimeErr.message);
      }
    );

    // Render initial frame behind the startup dialog
    renderer.render(scene);

    hud.showReady(() => {
      loop.start();
    });
  } catch (startupErr) {
    hud.showError('3D Initialization Error', startupErr.message);
  }
}

window.addEventListener('DOMContentLoaded', bootstrap);