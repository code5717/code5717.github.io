import { useEffect, type RefObject } from 'react';
import { setupAnchorScroll } from './anchor-scroll';

export function useSiteMotion(scopeRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    return setupAnchorScroll(scope);
  }, [scopeRef]);
}
