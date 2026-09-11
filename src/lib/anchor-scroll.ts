const HEADER_OFFSET_GAP = 16;

export function setupAnchorScroll(scope: HTMLElement) {
  const targetFor = (hash: string) => {
    try {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      return target && scope.contains(target) ? target : null;
    } catch {
      return null;
    }
  };

  const scrollToHash = (hash: string, updateHistory: boolean, focus = false) => {
    const section = targetFor(hash);
    if (!section) return;
    const topbar = scope.querySelector<HTMLElement>('.topbar');
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (focus) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
    window.scrollTo({
      top: Math.max(0, top - (topbar?.offsetHeight ?? 80) - HEADER_OFFSET_GAP),
      behavior: 'instant'
    });
    if (updateHistory && hash !== '#main' && window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
  };

  const handleClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || !scope.contains(link)) return;
    const hash = link.getAttribute('href');
    if (!hash || !targetFor(hash)) return;
    event.preventDefault();
    const updateHistory = hash !== '#main' && !link.classList.contains('skip-link');
    window.requestAnimationFrame(() => scrollToHash(hash, updateHistory, true));
  };
  const handleHistory = () => scrollToHash(window.location.hash, false, true);
  scope.addEventListener('click', handleClick);
  window.addEventListener('popstate', handleHistory);
  window.addEventListener('hashchange', handleHistory);
  const initialHash = window.location.hash;
  let initialNavigationCancelled = false;
  const cancelInitialNavigation = () => { initialNavigationCancelled = true; };
  const inputEvents = ['wheel', 'pointerdown', 'keydown'] as const;
  inputEvents.forEach(name => window.addEventListener(name, cancelInitialNavigation, { once: true, passive: true }));
  const initialFrame = window.requestAnimationFrame(() => scrollToHash(initialHash, false));
  void document.fonts.ready.then(() => {
    if (!initialNavigationCancelled && window.location.hash === initialHash) scrollToHash(initialHash, false);
  });
  return () => {
    scope.removeEventListener('click', handleClick);
    window.removeEventListener('popstate', handleHistory);
    window.removeEventListener('hashchange', handleHistory);
    initialNavigationCancelled = true;
    inputEvents.forEach(name => window.removeEventListener(name, cancelInitialNavigation));
    window.cancelAnimationFrame(initialFrame);
  };
}
