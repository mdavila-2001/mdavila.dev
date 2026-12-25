/** Los dispositivos de cada ficha giran unos grados hacia el puntero. */
export function setupDeviceTilt(stage: HTMLElement): void {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;

  const tilt = (x: number, y: number) => {
    stage.style.setProperty('--tilt-x', x.toFixed(3));
    stage.style.setProperty('--tilt-y', y.toFixed(3));
  };

  stage.addEventListener('pointermove', ({ clientX, clientY }) => {
    const { left, top, width, height } = stage.getBoundingClientRect();
    tilt(((clientX - left) / width) * 2 - 1, ((clientY - top) / height) * 2 - 1);
  });
  stage.addEventListener('pointerleave', () => tilt(0, 0));
}
