"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import styles from "./brewpos-demo-viewer.module.css";

const devices = ["Mobile", "Tablet", "Desktop"] as const;
type Device = (typeof devices)[number];

export function BrewPOSDemoViewer({ demoUrl, projectHref }: { demoUrl: string; projectHref: string }) {
  const groupName = useId();
  const titleId = useId();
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
    <section className={styles.viewer} aria-labelledby={titleId}>
      <h1 id={titleId} className="sr-only">BrewPOS interactive demo</h1>
      <header className={styles.toolbar}>
        <Link className={`text-link ${styles.back}`} href={projectHref}>
          <span aria-hidden="true">←</span> Back to BrewPOS
        </Link>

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
          <button className="button button-outline" type="button" onClick={restart}>Restart</button>
          <a className="button button-primary" href={demoUrl} target="_blank" rel="noopener noreferrer">
            Open in new tab <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className={styles.stage}>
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

      <div className={styles.caption}>
        <p><strong>Portfolio demo</strong> · Sample data and simulated transactions.</p>
        <p>If the viewer is blocked, <a href={demoUrl} target="_blank" rel="noopener noreferrer">open the demo in a new tab</a>.</p>
      </div>
    </section>
  );
}
