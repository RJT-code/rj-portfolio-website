export const introPendingAttribute = "data-dot-portrait-pending";
export const releaseIntroEvent = "rj:release-dot-portrait";

// This classic inline script runs in the head, before the browser can paint the body.
export const introBootstrap = `(() => {
  try {
    const isHomepageEntry = window.location.pathname === "/";
    if (isHomepageEntry && (typeof requestAnimationFrame !== "function" || typeof Path2D !== "function" || typeof AbortController !== "function")) return;

    const key = "rj-dot-portrait-v1";
    if (sessionStorage.getItem(key)) return;
    // An internal entry uses up the intro for this tab without hiding the page.
    sessionStorage.setItem(key, "1");
    if (!isHomepageEntry) return;

    const root = document.documentElement;
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const release = () => {
      clearTimeout(deadline);
      root.removeAttribute("${introPendingAttribute}");
      listeners.abort();
    };

    // Fail open if the client bundle never takes over.
    const deadline = setTimeout(release, 1200);
    document.addEventListener("${releaseIntroEvent}", release, options);
    document.addEventListener("pointerdown", release, options);
    document.addEventListener("focusin", release, options);
    document.addEventListener("keydown", event => {
      if (event.key === "Tab" || event.key === "Escape") release();
    }, options);
    window.addEventListener("wheel", release, { ...options, passive: true });
    window.addEventListener("scroll", () => {
      if (scrollX || scrollY) release();
    }, { ...options, passive: true });
    window.addEventListener("pagehide", release, options);
    window.addEventListener("popstate", release, options);
    window.addEventListener("hashchange", release, options);

    root.setAttribute("${introPendingAttribute}", "");
  } catch {
    // An unavailable session store leaves the server-rendered page visible.
  }
})();`;
