import { useEffect } from 'react';

// Plays <video> elements only while they are near the viewport, and always
// starts the first video immediately (usually the hero) for a fast first paint.
export function useAutoplayVideos(deps = []) {
  useEffect(() => {
    const videos = Array.from(document.querySelectorAll('video[data-autoplay]'));
    videos.forEach((v, i) => {
      v.muted = true;
      if (i > 0) v.preload = 'none';
    });
    if (videos[0]) {
      videos[0].preload = 'auto';
      videos[0].play().catch(() => {});
    }
    if (!('IntersectionObserver' in window)) {
      videos.forEach((v) => {
        v.preload = 'auto';
        v.play().catch(() => {});
      });
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting) {
            v.preload = 'auto';
            v.play().catch(() => {});
          } else if (!v.paused) {
            v.pause();
          }
        });
      },
      { rootMargin: '300px 0px' }
    );
    videos.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
