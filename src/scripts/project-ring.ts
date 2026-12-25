import {
  AmbientLight,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Fog,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from 'three';
import { FILTER_EVENT, type FilterEvent } from './project-filter';

export interface RingProject {
  id: string;
  name: string;
  accent: string;
  image: string;
  /** Ancho entre alto de la captura. */
  ratio: number;
}

interface Slab extends RingProject {
  group: Group;
  /** Lugar en el anillo; se desplaza con suavidad al filtrar. */
  slot: number;
  targetSlot: number;
  scale: number;
  targetScale: number;
}

const BACKGROUND = 0x131313;
const MAX_PIXEL_RATIO = 1.75;
const DEPTH = 0.12;
const SPACING = 3.25;
const MIN_RADIUS = 4;
const DRAG_THRESHOLD = 6;
const FLOOR = -1.25;

function roundedRect(width: number, height: number, radius: number): Shape {
  const [x, y] = [-width / 2, -height / 2];
  return new Shape()
    .moveTo(x + radius, y)
    .lineTo(x + width - radius, y)
    .absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false)
    .lineTo(x + width, y + height - radius)
    .absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2, false)
    .lineTo(x + radius, y + height)
    .absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI, false)
    .lineTo(x, y + radius)
    .absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false) as Shape;
}

/** Una pantalla con grosor, canto del color del proyecto y su reflejo en el suelo. */
function createSlab(project: RingProject, loader: TextureLoader, onLoad: () => void): Group {
  const isPhone = project.ratio < 1;
  const height = isPhone ? 2.3 : 1.85;
  const width = height * project.ratio;
  const radius = isPhone ? 0.14 : 0.07;
  const border = 0.05;

  const texture = loader.load(project.image, onLoad);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  const screenGeometry = new ShapeGeometry(roundedRect(width, height, radius), 8);
  const uv = screenGeometry.attributes.uv;
  for (let index = 0; index < uv.count; index += 1) {
    uv.setXY(index, uv.getX(index) / width + 0.5, uv.getY(index) / height + 0.5);
  }
  const screen = new Mesh(screenGeometry, new MeshBasicMaterial({ map: texture }));
  screen.position.z = DEPTH / 2 + 0.012;

  const bodyGeometry = new ExtrudeGeometry(roundedRect(width + border * 2, height + border * 2, radius + border), {
    depth: DEPTH,
    bevelEnabled: false,
    curveSegments: 8,
  });
  bodyGeometry.translate(0, 0, -DEPTH / 2);
  const accent = new Color(project.accent);
  const body = new Mesh(bodyGeometry, [
    new MeshStandardMaterial({ color: accent.clone().multiplyScalar(0.35), roughness: 0.45, metalness: 0.4 }),
    new MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.35, roughness: 0.3 }),
  ]);

  const reflection = new Mesh(
    screenGeometry,
    new MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.1, depthWrite: false }),
  );
  reflection.scale.y = -1;
  reflection.position.set(0, 2 * FLOOR, DEPTH / 2);

  const group = new Group();
  group.add(screen, body, reflection);
  group.userData.id = project.id;
  return group;
}

/** Anillo de proyectos en 3D: se arrastra, se recorre con los botones y sigue al filtro. */
export function createProjectRing(container: HTMLElement): void {
  const stage = container.querySelector<HTMLElement>('[data-ring-stage]')!;
  const title = container.querySelector<HTMLElement>('[data-ring-title]')!;
  const link = container.querySelector<HTMLAnchorElement>('[data-ring-link]')!;
  const projects: RingProject[] = JSON.parse(container.dataset.projects ?? '[]');

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
  const scene = new Scene();
  scene.fog = new Fog(BACKGROUND, 6, 19);
  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  const keyLight = new DirectionalLight(0xc7bffe, 2.6);
  keyLight.position.set(-3, 5, 6);
  scene.add(new AmbientLight(0xffffff, 0.9), keyLight);

  let needsRender = true;
  const requestRender = () => (needsRender = true);

  const loader = new TextureLoader();
  const slabs: Slab[] = projects.map((project, index) => {
    const group = createSlab(project, loader, requestRender);
    scene.add(group);
    return { ...project, group, slot: index, targetSlot: index, scale: 1, targetScale: 1 };
  });

  let active = slabs;
  // Entra girando un par de lugares y se detiene en el primero.
  let position = -2.5;
  let target = 0;

  const layout = () => {
    const looped = (active.length * SPACING) / (Math.PI * 2);
    return looped >= MIN_RADIUS
      ? { isLoop: true, radius: looped, step: (Math.PI * 2) / active.length }
      : { isLoop: false, radius: MIN_RADIUS, step: SPACING / MIN_RADIUS };
  };
  let { isLoop, radius, step } = layout();

  const frontIndex = () => {
    const index = Math.round(target);
    return isLoop ? MathUtils.euclideanModulo(index, active.length) : MathUtils.clamp(index, 0, active.length - 1);
  };

  const showCaption = () => {
    const front = active[frontIndex()];
    if (!front || title.textContent === front.name) return;
    title.textContent = front.name;
    link.href = `#${front.id}`;
  };

  const goTo = (index: number) => {
    target = isLoop ? index : MathUtils.clamp(index, 0, active.length - 1);
    showCaption();
    requestRender();
  };

  const filter = (ids: string[]) => {
    active = slabs.filter(({ id }) => ids.includes(id));
    slabs.forEach((slab) => {
      slab.targetScale = active.includes(slab) ? 1 : 0;
      if (active.includes(slab)) slab.targetSlot = active.indexOf(slab);
    });
    isLoop = layout().isLoop;
    // Un arco corto empieza por el centro, con proyectos a ambos lados.
    const start = isLoop ? 0 : Math.floor((active.length - 1) / 2);
    position = start;
    goTo(start);
  };

  const pointer = new Vector2();
  let drag: { x: number; origin: number; moved: boolean } | null = null;
  const dragUnit = () => Math.min(260, stage.clientWidth * 0.45);

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, origin: target, moved: false };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', ({ clientX, clientY }) => {
    const { left, top, width, height } = stage.getBoundingClientRect();
    pointer.set(((clientX - left) / width) * 2 - 1, -((clientY - top) / height) * 2 + 1);
    requestRender();
    if (!drag) return;
    const distance = clientX - drag.x;
    drag.moved ||= Math.abs(distance) > DRAG_THRESHOLD;
    if (drag.moved) goTo(drag.origin - distance / dragUnit());
  });
  const raycaster = new Raycaster();
  stage.addEventListener('pointerup', () => {
    const wasDragged = drag?.moved;
    drag = null;
    if (wasDragged) return goTo(Math.round(target));
    raycaster.setFromCamera(pointer, camera);
    const [hit] = raycaster.intersectObjects(active.map(({ group }) => group));
    const index = active.findIndex(({ id }) => id === hit?.object.parent?.userData.id);
    if (index < 0) return;
    if (index === frontIndex()) return link.click();
    const offset = index - frontIndex();
    const half = active.length / 2;
    goTo(target + (isLoop ? MathUtils.euclideanModulo(offset + half, active.length) - half : offset));
  });
  stage.addEventListener('pointercancel', () => {
    drag = null;
    goTo(Math.round(target));
  });

  container.querySelector('[data-ring-previous]')!.addEventListener('click', () => goTo(Math.round(target) - 1));
  container.querySelector('[data-ring-next]')!.addEventListener('click', () => goTo(Math.round(target) + 1));
  document.addEventListener(FILTER_EVENT, (event) => filter((event as FilterEvent).detail.ids));

  /** Acerca `value` a `goal` y avisa si todavía falta recorrido. */
  const approach = (value: number, goal: number, delta: number, speed = 5) => {
    if (Math.abs(goal - value) < 0.0005) return goal;
    needsRender = true;
    return MathUtils.damp(value, goal, speed, delta);
  };

  let previousTime = 0;
  const update = (milliseconds: number) => {
    const delta = Math.min((milliseconds - previousTime) / 1000, 0.05);
    previousTime = milliseconds;
    if (!needsRender) return;
    needsRender = false;

    const goal = layout();
    radius = approach(radius, goal.radius, delta);
    step = approach(step, goal.step, delta);
    position = approach(position, target, delta, 4.5);
    camera.position.x = approach(camera.position.x, pointer.x * 0.45, delta, 3);

    slabs.forEach((slab) => {
      slab.slot = approach(slab.slot, slab.targetSlot, delta);
      slab.scale = approach(slab.scale, slab.targetScale, delta, 7);
      const angle = (slab.slot - position) * step;
      slab.group.visible = slab.scale > 0.01;
      slab.group.scale.setScalar(Math.max(slab.scale, 0.001));
      slab.group.position.set(Math.sin(angle) * radius, 0, (Math.cos(angle) - 1) * radius);
      slab.group.rotation.y = angle;
    });
    camera.lookAt(0, -0.3, 0);
    renderer.render(scene, camera);
  };

  new ResizeObserver(() => {
    const { clientWidth, clientHeight } = stage;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    // En pantallas estrechas la cámara se aleja para que quepa una ventana entera.
    camera.position.set(0, 0.95, Math.max(5.2, 5.6 / camera.aspect));
    camera.updateProjectionMatrix();
    requestRender();
  }).observe(stage);

  // Fuera de pantalla no se dibuja nada.
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? update : null);
  }).observe(stage);

  const visibleIds = [...document.querySelectorAll<HTMLElement>('[data-project]:not([hidden])')].map(
    ({ dataset }) => dataset.project ?? '',
  );
  if (visibleIds.length < slabs.length) filter(visibleIds);
  showCaption();
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.append(renderer.domElement);
}
