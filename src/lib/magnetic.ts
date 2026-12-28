/**
 * Global delegated magnetic hover pull for primary `.mc-btn-3d` buttons.
 * Runs only on fine-pointer desktops when reduced motion is not requested,
 * updates two CSS custom properties (`--mag-x`, `--mag-y`), and causes zero
 * React re-renders.
 */
export function attachMagneticButtons(): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const enabled =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!enabled) return () => {};

  let activeBtn: HTMLElement | null = null;

  const reset = (el: HTMLElement | null) => {
    if (!el) return;
    el.style.removeProperty('--mag-x');
    el.style.removeProperty('--mag-y');
  };

  const onPointerMove = (e: PointerEvent) => {
    const target = e.target instanceof Element ? e.target.closest<HTMLElement>('.mc-btn-3d') : null;
    const btn = target && !target.hasAttribute('disabled') ? target : null;

    if (btn !== activeBtn) {
      reset(activeBtn);
      activeBtn = btn;
    }
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    btn.style.setProperty('--mag-x', `${(nx * 3.5).toFixed(2)}px`);
    btn.style.setProperty('--mag-y', `${(ny * 2.5).toFixed(2)}px`);
  };

  const onBlur = () => {
    reset(activeBtn);
    activeBtn = null;
  };

  document.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('blur', onBlur);
  document.addEventListener('mouseleave', onBlur);

  return () => {
    reset(activeBtn);
    document.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('blur', onBlur);
    document.removeEventListener('mouseleave', onBlur);
  };
}
