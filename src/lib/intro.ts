/*
  Intro handoff signal. The preloader completing must start the hero reveal
  WITHOUT re-rendering the hero: SplitText mutates the headline's DOM into
  per-character spans, and a React re-render of that subtree would fight the
  reconciler. So the handoff travels as a window event + a sticky flag instead of
  a prop, and the hero (memoized) plays a pre-built, paused timeline on receipt.
*/

const EVENT = "gt:intro-done";
const FLAG = "__gtIntroDone";

type FlagCarrier = Record<typeof FLAG, boolean>;

export function markIntroDone(): void {
  (window as unknown as FlagCarrier)[FLAG] = true;
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function isIntroDone(): boolean {
  return Boolean((window as unknown as FlagCarrier)[FLAG]);
}

/** Run cb once the intro is done (immediately if it already is). Returns an unsubscribe. */
export function onIntroDone(cb: () => void): () => void {
  if (isIntroDone()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(EVENT, handler, { once: true });
  return () => window.removeEventListener(EVENT, handler);
}
