"use client";

import { useEffect, useId, useState } from "react";
import styles from "./brewpos-demo-viewer.module.css";

const devices = ["Mobile", "Tablet", "Desktop"] as const;
type Device = (typeof devices)[number];

export function BrewPOSDemoViewer({ demoUrl }: { demoUrl: string }) {
  const groupName = useId();
  const [device, setDevice] = useState<Device>("Tablet");
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timeout = window.setTimeout(() => setLoading(false), 12000);
    return () => window.clearTimeout(timeout);
  }, [attempt, loading]);

  function restart() {
    setLoading(true);
    setAttempt((current) => current + 1);
  }

  return (
    <div className={styles.viewer}>
      <div className={styles.toolbar}>
        <fieldset className={styles.devices}>
          <legend className="sr-only">Preview device</legend>
          {devices.map((option) => (
            <label key={option}>
              <input
                className="sr-only"
                type="radio"
                name={groupName}
                value={option}
                checked={device === option}
                onChange={() => setDevice(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>

        <div className={styles.actions}>
          <button className="button button-outline" type="button" onClick={restart}>Restart Demo</button>
          <a className="button button-primary" href={demoUrl} target="_blank" rel="noopener noreferrer">
            Open in new tab <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className={styles.stage}>
        <p className={styles.status}>
          If the frame stays blank or browser storage is unavailable,{" "}
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">open the demo in a new tab</a>.
        </p>

        <div className={styles.frame} data-device={device.toLowerCase()}>
          <p className={styles.loading} role="status" hidden={!loading}>Loading the BrewPOS demo…</p>
          <iframe
            key={attempt}
            className={styles.app}
            title="BrewPOS interactive point-of-sale demo"
            src={demoUrl}
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerPolicy="no-referrer"
            // The event can also fire for a blocked frame. Keep the direct link available.
            onLoad={() => setLoading(false)}
          />
        </div>
      </div>
    </div>
  );
}
