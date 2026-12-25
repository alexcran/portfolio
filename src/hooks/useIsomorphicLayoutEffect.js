import { useEffect, useLayoutEffect } from 'react';

// React warns about useLayoutEffect while prerendering, where effects never run.
export const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;
