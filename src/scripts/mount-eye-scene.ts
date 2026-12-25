/**
 * Carga la escena 3D solo cuando aporta: el logo estático ya está en pantalla
 * y se queda ahí si hay movimiento reducido, ahorro de datos o no hay WebGL.
 */
export function mountEyeSceneWhenIdle(container: HTMLElement): void {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  const prefersStatic = matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData;
  if (prefersStatic) return;

  const whenIdle = window.requestIdleCallback ?? ((callback: () => void) => setTimeout(callback, 200));

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    whenIdle(async () => {
      try {
        const { createEyeScene } = await import('./eye-scene');
        createEyeScene(container);
        container.dataset.ready = '';
      } catch (error) {
        console.warn('Escena 3D no disponible; se mantiene el logo estático.', error);
      }
    });
  });
  observer.observe(container);
}
