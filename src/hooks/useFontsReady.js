import { useEffect, useState } from "react";

// SplitText and text-on-path need the real font metrics, so effects wait for this.
export default function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}
