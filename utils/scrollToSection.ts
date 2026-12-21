// Scrolls to a section, 50px below the top edge. The scroll is smooth (CSS),
// and on the way lazy images in the sections it passes load and grow the page,
// so the target moves under it: when the scroll ends, land again on where the
// section is now (a few times at most, for a page still settling).
export function scrollToSection(id: string, offset = 50): void {
  if (!import.meta.client) return;
  const target = (): number | null => {
    const el = document.getElementById(id);
    return el ? el.getBoundingClientRect().top + window.scrollY - offset : null;
  };
  const first = target();
  if (first === null) return;
  window.scrollTo({ top: first });

  if (!("onscrollend" in window)) return;
  let corrections = 0;
  const settle = () => {
    const now = target();
    const reachable =
      document.documentElement.scrollHeight - window.innerHeight;
    if (
      now !== null &&
      Math.abs(Math.min(now, reachable) - window.scrollY) > 2 &&
      corrections < 3
    ) {
      corrections += 1;
      window.scrollTo({ top: now });
      return;
    }
    window.removeEventListener("scrollend", settle);
  };
  window.addEventListener("scrollend", settle);
  // Whatever happens, stop following after a while: the reader may scroll on.
  window.setTimeout(
    () => window.removeEventListener("scrollend", settle),
    4000,
  );
}
