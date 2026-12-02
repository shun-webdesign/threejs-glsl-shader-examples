// Shared setup for every example.
//
// The book's code listings focus on the material and the shaders.
// This file provides the usual Three.js setup around them:
// a Scene, a Camera, a Renderer, a render loop, and resize handling (see section 1-4).

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * @param {object}  [options]
 * @param {boolean} [options.fullscreen=false]  Use an orthographic camera so a 2×2 plane fills the screen (sections 4-4, 7-4).
 * @param {number[]} [options.cameraPosition=[0, 0, 2.6]]  Camera position for the perspective camera.
 * @param {boolean} [options.controls=false]  Drag to orbit the camera.
 * @param {number}  [options.background=0x111111]  Clear color.
 */
export function createStage({
  fullscreen = false,
  cameraPosition = [0, 0, 2.6],
  controls = false,
  background = 0x111111,
} = {}) {
  const scene = new THREE.Scene();

  const camera = fullscreen
    ? new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    : new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(...(fullscreen ? [0, 0, 1] : cameraPosition));
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(background);
  document.body.appendChild(renderer.domElement);

  const orbit = controls ? new OrbitControls(camera, renderer.domElement) : null;
  if (orbit) orbit.enableDamping = true;

  const resizeCallbacks = [];

  window.addEventListener('resize', () => {
    if (camera.isPerspectiveCamera) {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
    }
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    for (const callback of resizeCallbacks) callback(innerWidth, innerHeight);
  });

  // THREE.Clock is deprecated since r183. THREE.Timer is its replacement.
  const timer = new THREE.Timer();
  timer.connect(document); // pauses time while the tab is hidden

  /**
   * Starts the render loop.
   * @param {(elapsed: number, delta: number) => void} [onFrame]  Called every frame with seconds.
   * @param {() => void} [render]  Draws the frame. Chapter 13 passes `() => composer.render()`.
   */
  function start(onFrame, render = () => renderer.render(scene, camera)) {
    renderer.setAnimationLoop((timestamp) => {
      timer.update(timestamp);
      onFrame?.(timer.getElapsed(), timer.getDelta());
      orbit?.update();
      render();
    });
  }

  /** Registers a callback that runs after the window is resized. */
  function onResize(callback) {
    resizeCallbacks.push(callback);
  }

  return { scene, camera, renderer, start, onResize };
}
