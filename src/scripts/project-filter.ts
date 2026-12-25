/** Evento que avisa a la galería 3D de qué proyectos quedan visibles. */
export const FILTER_EVENT = 'projects:filter';
export type FilterEvent = CustomEvent<{ ids: string[] }>;

const PARAM = 'framework';

/** Filtra las fichas por framework y guarda la elección en la URL para poder compartirla. */
export function setupProjectFilter(bar: HTMLElement): void {
  const chips = [...bar.querySelectorAll<HTMLButtonElement>('[data-framework]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-frameworks]')];
  const groups = [...document.querySelectorAll<HTMLElement>('[data-project-group]')];
  const status = bar.querySelector<HTMLElement>('[data-filter-status]');

  const apply = (framework: string) => {
    const visible = cards.filter((card) => !framework || card.dataset.frameworks?.split(' ').includes(framework));
    cards.forEach((card) => (card.hidden = !visible.includes(card)));
    groups.forEach((group) => (group.hidden = !visible.some((card) => group.contains(card))));
    chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.framework === framework)));
    if (status) {
      const { one, many } = status.dataset;
      status.textContent = `${visible.length} ${visible.length === 1 ? one : many}`;
    }
    const ids = visible.map((card) => card.dataset.project ?? '');
    document.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: { ids } }) satisfies FilterEvent);
  };

  const fromUrl = () => {
    const requested = new URLSearchParams(location.search).get(PARAM) ?? '';
    return chips.some((chip) => chip.dataset.framework === requested) ? requested : '';
  };

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      const framework = chip.dataset.framework ?? '';
      const url = new URL(location.href);
      if (framework) url.searchParams.set(PARAM, framework);
      else url.searchParams.delete(PARAM);
      url.hash = '';
      history.replaceState(null, '', url);
      apply(framework);
    }),
  );

  bar.hidden = false;
  if (fromUrl()) apply(fromUrl());
}
