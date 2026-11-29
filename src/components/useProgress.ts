import { useEffect, useState } from 'react';
import {
  emptyProgress,
  loadProgress,
  subscribe,
  storageUnavailable,
  type Progress,
} from '../lib/store';
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const data = await loadProgress();
      if (active) {
        setProgress(data);
        setReady(true);
        setUnavailable(storageUnavailable());
      }
    };
    void refresh();
    const unsub = subscribe(() => {
      void refresh();
    });
    const focus = () => {
      void refresh();
    };
    window.addEventListener('focus', focus);
    return () => {
      active = false;
      unsub();
      window.removeEventListener('focus', focus);
    };
  }, []);
  return { progress, ready, unavailable };
}
