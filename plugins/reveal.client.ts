// Entrance animations on scroll: an element with data-reveal="fade-up" (or
// fade-left / fade-right) fades in once, when it first comes into view, after
// its optional data-reveal-delay (ms). Nothing hides again on the way back up.
//
// An IntersectionObserver does the watching, so there is no scroll listener
// and no cached positions to go stale when images load; a MutationObserver
// picks up elements rendered later. The motion itself is CSS
// (assets/css/reveal.css), on transform and opacity only.

const SELECTOR = "[data-reveal]";

export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement;
  root.classList.add("reveal-ready");

  const show = (el: Element, animate: boolean) => {
    if (!animate) el.classList.add("reveal-instant");
    el.classList.add("revealed");
    io.unobserve(el);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target, true);
        // Already scrolled past (a reload mid-page, a jump from the menu):
        // there, not animated into place behind the reader's back.
        else if (entry.boundingClientRect.bottom < 0) show(entry.target, false);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  const watch = (scope: ParentNode) => {
    scope.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (el.dataset.revealWatched) return;
      el.dataset.revealWatched = "1";
      const delay = Number(el.dataset.revealDelay);
      if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
      io.observe(el);
    });
  };

  new MutationObserver((mutations) => {
    for (const mutation of mutations)
      for (const node of mutation.addedNodes)
        if (node instanceof Element) {
          if (node.matches(SELECTOR)) watch(node.parentElement ?? document);
          else watch(node);
        }
  }).observe(document.body, { childList: true, subtree: true });

  nuxtApp.hook("app:mounted", () => watch(document));
});
