import { useSyncExternalStore } from "react";
import styles from "./FxSwitch.module.css";

/*
 * The scan-line overlay (.scanlines in global.css) is on unless <html> says
 * data-fx="off". index.html sets that attribute from localStorage before the
 * first paint, so a visitor who turned it off never sees it flash back on.
 * This switch reads and writes the same attribute; the server and the
 * hydrating render both assume "on", and useSyncExternalStore then catches
 * up with the real value without a hydration mismatch.
 */
const KEY = "fx";
const EVENT = "fx-change";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

const getSnapshot = () => document.documentElement.dataset.fx !== "off";
const getServerSnapshot = () => true;

function setFx(on: boolean) {
  if (on) delete document.documentElement.dataset.fx;
  else document.documentElement.dataset.fx = "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private mode or storage turned off: the choice lasts for this page only.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Turns the page's scan lines on and off. */
export function FxSwitch() {
  const on = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <button type="button" className={styles.fx} aria-pressed={on} onClick={() => setFx(!on)}>
      <span className={styles.dot} data-on={on || undefined} aria-hidden="true" />
      掃描線 FX
    </button>
  );
}
