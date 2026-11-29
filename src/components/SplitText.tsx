// A focused adaptation of the React Bits SplitText pattern.
// Original: David Haz / React Bits, MIT + Commons Clause. See THIRD_PARTY_NOTICES.md.
import { useEffect, useRef } from 'react';
export default function SplitText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function animate() {
      const [{ gsap }, { SplitText: Split }] = await Promise.all([
        import('gsap'),
        import('gsap/SplitText'),
      ]);
      await document.fonts.ready;
      if (disposed || !ref.current) return;
      gsap.registerPlugin(Split);
      const split = Split.create(ref.current, { type: 'words', aria: 'auto' });
      const tween = gsap.fromTo(
        split.words,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          onComplete: () => split.revert(),
        },
      );
      cleanup = () => {
        tween.kill();
        split.revert();
      };
    }
    void animate();
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [text]);
  return <span ref={ref}>{text}</span>;
}
