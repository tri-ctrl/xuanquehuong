export function presentation(stage: HTMLElement) {
  const toggle = stage.querySelector<HTMLButtonElement>('#fullscreen')!;
  const hide = stage.querySelector<HTMLButtonElement>('#hide')!;
  const panel = stage.querySelector<HTMLElement>('#controls')!;
  function show(active: boolean) {
    stage.classList.toggle('present', active);
    toggle.textContent = active ? 'Thoát toàn màn hình' : 'Toàn màn hình';
    hide.hidden = !active;
    controls(
      active &&
        stage.classList.contains('loto') &&
        matchMedia('(max-width:480px) and (max-height:650px)').matches,
    );
    stage.scrollTop = 0;
  }
  hide.onclick = () => controls(!panel.hidden);
  function controls(hidden: boolean) {
    panel.hidden = hidden;
    hide.textContent = panel.hidden ? 'Hiện điều khiển' : 'Ẩn điều khiển';
    hide.setAttribute('aria-expanded', String(!panel.hidden));
  }
  toggle.onclick = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => show(false));
    } else if (stage.classList.contains('present')) show(false);
    else {
      show(true);
      // Keep the viewport presentation if the browser declines native fullscreen.
      if (document.fullscreenEnabled)
        await stage.requestFullscreen().catch(() => {});
    }
  };
  document.addEventListener('fullscreenchange', () =>
    show(document.fullscreenElement === stage),
  );
  const actions: Record<string, string> = {
    ' ': 'draw',
    f: 'fullscreen',
    p: 'pause',
    m: 'sound',
    r: 'repeat',
  };
  document.addEventListener('keydown', (e) => {
    if (
      e.defaultPrevented ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      document.querySelector('dialog[open]')
    )
      return;
    if (
      e.target instanceof HTMLElement &&
      (e.target.isContentEditable || e.target.closest('input,textarea,select'))
    )
      return;
    if (
      e.key === 'Escape' &&
      !document.fullscreenElement &&
      stage.classList.contains('present')
    )
      show(false);
    const action = actions[e.key.toLowerCase()];
    if (!action) return;
    e.preventDefault();
    if (!e.repeat)
      stage.querySelector<HTMLButtonElement>('#' + action)?.click();
  });
}
