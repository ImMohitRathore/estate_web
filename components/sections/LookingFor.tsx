import { Fragment } from "react";
import type { ViewModel } from "../types";

/* ABOUT: premium, white */
export default function LookingFor({ v }: { v: ViewModel }) {
  return (
    <section
      id="about"
      className="m-sec"
      style={{ background: "#FFFFFF", padding: "128px 40px 112px", color: "#1C1C1E" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "72px" }}>
        <div className="es-rise" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "13px",
                letterSpacing: "0.06em",
                color: "#6E6A67",
              }}
            >
              <span style={{ width: "32px", height: "1px", background: "#AC9F96" }} />
              FIND YOUR PERFECT PROPERTY!
            </span>
            <h2
              aria-live="polite"
              style={{ margin: "0", fontSize: "64px", lineHeight: "1.08", fontWeight: "300", letterSpacing: "-0.03em" }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "min(40px, 8vw)",
                  lineHeight: "1.2",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                Looking for
              </span>
              <span
                style={{
                  display: "block",
                  height: "1.2em",
                  overflow: "hidden",
                  fontWeight: "500",
                  fontSize: "min(62px, 10vw)",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                  color: "#8A7D73",
                }}
              >
                <span
                  style={{
                    display: "block",
                    transform: `translateY(${v.lfY})`,
                    transition: "transform .8s cubic-bezier(.65,0,.2,1)",
                  }}
                >
                  {v.lfWords.map((w: any, wIdx: number) => (
                    <Fragment key={wIdx}>
                      <span style={{ display: "block", height: "1.2em", lineHeight: "1.2em" }}>{w.t}</span>
                    </Fragment>
                  ))}
                </span>
              </span>
            </h2>
            <p
              style={{
                margin: "0",
                maxWidth: "440px",
                fontSize: "16px",
                fontWeight: "300",
                lineHeight: "1.75",
                color: "#3F3C3A",
              }}
            >
              Your One-Stop Destination for Verified, Exclusive & Premium Properties Across Land, Residential,
              Commercial & Industrial Segments in Pune & Mumbai, Maharashtra, India.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {v.lfChips.map((c: any, cIdx: number) => (
                <Fragment key={cIdx}>
                  <button
                    type="button"
                    onClick={c.pick}
                    aria-pressed={c.sel}
                    style={{
                      border: `1px solid ${c.bd}`,
                      background: c.bg,
                      color: c.fg,
                      padding: "8px 14px",
                      borderRadius: "999px",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      cursor: "pointer",
                      transition: "all .4s",
                    }}
                  >
                    {c.t}
                  </button>
                </Fragment>
              ))}
            </div>
            <a
              href="#enquiry"
              style={{
                alignSelf: "flex-start",
                background: "#1C1C1E",
                color: "#FFFFFF",
                padding: "15px 26px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Explore now
            </a>
          </div>
          <div
            style={{
              flex: "1 1 520px",
              minWidth: "0",
              position: "relative",
              aspectRatio: "5 / 4",
              borderRadius: "28px",
              overflow: "hidden",
              background: "#EDE8E3",
            }}
          >
            {v.lfImgs.map((im: any, imIdx: number) => (
              <Fragment key={imIdx}>
                <div style={{ position: "absolute", inset: "0", opacity: im.op, transition: "opacity 1s ease" }}>
                  <img
                    src={im.img}
                    alt={im.alt}
                    style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </Fragment>
            ))}
            <span
              className="glass-dark"
              style={{
                position: "absolute",
                left: "16px",
                bottom: "16px",
                borderRadius: "999px",
                padding: "10px 18px",
                color: "#FFFFFF",
                fontSize: "15px",
                fontWeight: "500",
              }}
            >
              {v.lfCur}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
