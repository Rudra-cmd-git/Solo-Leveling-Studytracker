/**
 * Embers drifting up through the light. Positions and timings are fixed (not
 * random) so the scene renders identically on the server and the client, and
 * so hydration never sees a different sky. Shared by the landing hero, the
 * auth pages and the awakening sequence — one sky for the whole product.
 */
const EMBERS: {
  left: string;
  dur: string;
  delay: string;
  drift: string;
  peak: number;
  gold?: boolean;
}[] = [
  { left: "3%", dur: "14s", delay: "-3s", drift: "30px", peak: 0.75 },
  { left: "8%", dur: "17s", delay: "-9s", drift: "-18px", peak: 0.65 },
  { left: "13%", dur: "13s", delay: "-6s", drift: "24px", peak: 0.9, gold: true },
  { left: "18%", dur: "16s", delay: "-12s", drift: "-26px", peak: 0.7 },
  { left: "24%", dur: "14s", delay: "-4.5s", drift: "18px", peak: 0.8 },
  { left: "30%", dur: "18s", delay: "-14s", drift: "-22px", peak: 0.75 },
  { left: "36%", dur: "13s", delay: "-8s", drift: "28px", peak: 0.9, gold: true },
  { left: "42%", dur: "15s", delay: "-1.5s", drift: "-30px", peak: 0.7 },
  { left: "48%", dur: "17s", delay: "-11s", drift: "20px", peak: 0.65 },
  { left: "54%", dur: "12s", delay: "-5s", drift: "-24px", peak: 0.85 },
  { left: "60%", dur: "16s", delay: "-13s", drift: "26px", peak: 0.7, gold: true },
  { left: "66%", dur: "13s", delay: "-7s", drift: "-20px", peak: 0.75 },
  { left: "72%", dur: "15s", delay: "-2.5s", drift: "22px", peak: 0.7 },
  { left: "78%", dur: "18s", delay: "-10s", drift: "-26px", peak: 0.75, gold: true },
  { left: "84%", dur: "14s", delay: "-8.5s", drift: "-18px", peak: 0.65 },
  { left: "89%", dur: "16s", delay: "-4s", drift: "24px", peak: 0.8 },
  { left: "94%", dur: "13s", delay: "-6.5s", drift: "-22px", peak: 0.75, gold: true },
  { left: "95%", dur: "15s", delay: "-11.5s", drift: "18px", peak: 0.6 },
];

/** A field of cold light drifting upward. Pure decoration, zero events. */
export function EmberField() {
  return (
    <div className="ember-field" aria-hidden>
      {EMBERS.map((ember, index) => (
        <span
          key={index}
          className={`ember${ember.gold ? " ember-gold" : ""}`}
          style={{
            left: ember.left,
            "--dur": ember.dur,
            "--delay": ember.delay,
            "--drift": ember.drift,
            "--peak": ember.peak,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
