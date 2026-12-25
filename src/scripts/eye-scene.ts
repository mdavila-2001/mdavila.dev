import {
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  LineBasicMaterial,
  LineLoop,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { eyePath } from './eye-path';

const COLORS = { eye: 0x5f578f, lavender: 0xc7bffe, mint: 0x94d2ca } as const;

/** Las unidades del SVG se reducen para que el ojo mida unas 4 unidades de ancho. */
const SCALE = 0.0115;
const MAX_PIXEL_RATIO = 1.75;
/** El movimiento automático se apaga a los 5 s; después solo responde al puntero. */
const AMBIENT_SECONDS = { full: 3.5, end: 5 };
const MAX_TILT = { x: 0.35, y: 0.55 };
/** Centro del iris en coordenadas del SVG. */
const IRIS = { x: 311, y: 220 };

function createEye(): Mesh {
  const { paths } = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg"><path d="${eyePath}"/></svg>`,
  );
  const geometry = new ExtrudeGeometry(paths[0].toShapes(), {
    depth: 22,
    bevelEnabled: true,
    bevelThickness: 9,
    bevelSize: 1.5,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geometry.translate(-IRIS.x, -IRIS.y, -11);
  const material = new MeshStandardMaterial({ color: COLORS.eye, metalness: 0.35, roughness: 0.32 });
  return new Mesh(geometry, material);
}

/** Los símbolos «</>» del iris, hechos con barras luminosas. */
function createCodeGlyph(): Group {
  const glyph = new Group();
  const material = new MeshBasicMaterial({ color: COLORS.mint });
  const addBar = (x: number, y: number, length: number, angle: number) => {
    const bar = new Mesh(new BoxGeometry(length, 4.5, 4), material);
    bar.position.set(x, y, -22);
    bar.rotation.z = angle;
    glyph.add(bar);
  };

  addBar(-26, -6, 18, -0.75);
  addBar(-26, 6, 18, 0.75);
  addBar(0, 0, 36, -1.15);
  addBar(26, -6, 18, 0.75);
  addBar(26, 6, 18, -0.75);
  glyph.position.set(-18, 2, 0);
  glyph.scale.set(0.85, 0.85, 1);
  return glyph;
}

function createRing(radius: number, opacity: number): LineLoop {
  const points = Array.from({ length: 128 }, (_, index) => {
    const angle = (index / 128) * Math.PI * 2;
    return new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, -0.6);
  });
  const material = new LineBasicMaterial({ color: COLORS.lavender, transparent: true, opacity });
  return new LineLoop(new BufferGeometry().setFromPoints(points), material);
}

/** Dibuja el logo en 3D dentro de `container`; el ojo sigue al puntero. */
export function createEyeScene(container: HTMLElement): void {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.z = 8.4;

  const eye = new Group();
  eye.add(createEye(), createCodeGlyph());
  eye.scale.setScalar(SCALE);
  // El eje Y del SVG apunta hacia abajo: media vuelta en X lo endereza y deja
  // al frente la cara de Z negativa, donde está el símbolo del iris.
  eye.rotation.x = Math.PI;

  const pivot = new Group();
  pivot.add(eye);
  scene.add(pivot, createRing(1.5, 0.35), createRing(2.05, 0.22), createRing(2.5, 0.12));

  const keyLight = new DirectionalLight(COLORS.lavender, 3.2);
  keyLight.position.set(-2, 4, 5);
  const scanLight = new PointLight(COLORS.mint, 14, 10);
  scene.add(new AmbientLight(0xffffff, 0.7), keyLight, scanLight);

  const target = { x: 0, y: 0 };
  window.addEventListener(
    'pointermove',
    ({ clientX, clientY }) => {
      const { left, top, width, height } = container.getBoundingClientRect();
      const offsetX = (clientX - left - width / 2) / innerWidth;
      const offsetY = (clientY - top - height / 2) / innerHeight;
      target.y = MathUtils.clamp(offsetX * 1.6, -1, 1) * MAX_TILT.y;
      target.x = MathUtils.clamp(offsetY * 1.6, -1, 1) * MAX_TILT.x;
    },
    { passive: true },
  );

  let previousTime = 0;
  let visibleTime = 0;
  const render = (milliseconds: number) => {
    const time = milliseconds / 1000;
    const delta = Math.min(time - previousTime, 0.1);
    previousTime = time;
    visibleTime += delta;
    const ambient = 1 - MathUtils.smoothstep(visibleTime, AMBIENT_SECONDS.full, AMBIENT_SECONDS.end);
    const isSettled =
      ambient === 0 &&
      Math.abs(pivot.rotation.x - target.x) + Math.abs(pivot.rotation.y - target.y) < 0.001;
    if (isSettled) return;
    pivot.rotation.x = MathUtils.damp(pivot.rotation.x, target.x, 5, delta);
    pivot.rotation.y = MathUtils.damp(pivot.rotation.y, target.y + Math.sin(visibleTime * 0.6) * 0.12 * ambient, 5, delta);
    // Una luz que barre la superficie, como un escáner.
    if (ambient > 0) {
      scanLight.position.set(Math.sin(visibleTime * 1.25) * 3 * ambient, Math.cos(visibleTime * 0.5) * 0.8, 2.6);
    }
    renderer.render(scene, camera);
  };

  new ResizeObserver(() => {
    const { clientWidth, clientHeight } = container;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }).observe(container);

  // Fuera de pantalla no se dibuja nada.
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? render : null);
  }).observe(container);

  container.append(renderer.domElement);
}
