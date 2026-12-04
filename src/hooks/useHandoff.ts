import { useEffect, useState } from 'react';
import { clearHandoff, HandoffKey, peekHandoff } from '../utils/intentHandoff';

/**
 * Value handed over from another screen (see utils/intentHandoff). Read once on mount and cleared
 * after commit, so StrictMode's double state-initialiser call still sees it.
 */
export function useHandoff(key: HandoffKey): string | null {
  const [value] = useState<string | null>(() => peekHandoff(key));
  useEffect(() => {
    clearHandoff(key);
  }, [key]);
  return value;
}
