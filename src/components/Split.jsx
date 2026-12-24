import { Fragment, useEffect, useRef, useState } from 'react';

/** A headline whose words rise in, one after another, the first time it scrolls into view. */
export default function Split({ as: Tag = 'h2', children }) {
  const ref = useRef();
  const [wait, setWait] = useState(true);
  useEffect(() => {
    const seen = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      setWait(false);
      seen.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);
  const words = String(children).trim().split(/\s+/);
  return (
    <Tag ref={ref} className={wait ? 'split wait' : 'split'}>
      {words.map((word, i) => <Fragment key={i}><span className="w"><span style={{ '--i': i }}>{word}</span></span>{' '}</Fragment>)}
    </Tag>
  );
}
