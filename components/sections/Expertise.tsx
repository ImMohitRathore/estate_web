import { Fragment } from "react";
import type { ViewModel } from "../types";

/* INTERIORS: 3D perspective gallery on a dark glass stage */
export default function Expertise({ v }: { v: ViewModel }) {
  return (
    <section
      id="interiors"
      className="m-sec"
      aria-label="Work that defines our expertise"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0B0D11",
        padding: "64px 40px 48px",
        color: "#FFFFFF",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "radial-gradient(60% 70% at 78% 40%, rgba(172,159,150,0.16) 0%, rgba(11,13,17,0) 60%), radial-gradient(40% 50% at 10% 90%, rgba(120,140,160,0.10) 0%, rgba(11,13,17,0) 70%)",
        }}
      />
      <svg
        aria-hidden="true"
        className="es-glass1"
        width="900"
        height="900"
        viewBox="0 0 900 900"
        style={{ position: "absolute", right: "-260px", top: "-220px", opacity: "0.55" }}
      >
        <defs>
          <linearGradient id="esG1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset=".45" stopColor="#AC9F96" stopOpacity="0.08" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M120 820 C 80 480, 300 140, 720 90 C 600 260, 470 520, 520 860"
          fill="none"
          stroke="url(#esG1)"
          strokeWidth="46"
          strokeLinecap="round"
        />
        <path
          d="M220 860 C 210 560, 380 300, 820 230"
          fill="none"
          stroke="url(#esG1)"
          strokeWidth="14"
          strokeLinecap="round"
          opacity=".7"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="es-glass2"
        width="700"
        height="700"
        viewBox="0 0 700 700"
        style={{ position: "absolute", left: "-240px", bottom: "-300px", opacity: "0.35" }}
      >
        <path
          d="M60 640 C 120 360, 360 160, 660 120"
          fill="none"
          stroke="url(#esG1)"
          strokeWidth="34"
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          position: "relative",
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "26px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "11px",
            letterSpacing: "0.22em",
            color: "#FFFFFF",
            paddingBottom: "18px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <span>OUR EXPERTISE & SERVICES</span>
          <span className="m-hide" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            SCROLL OVER THE IMAGE TO EXPLORE
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 40px", alignItems: "center" }}>
          <div
            className="es-rise"
            style={{ flex: "0 1 360px", minWidth: "260px", display: "flex", flexDirection: "column", gap: "18px" }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "11px",
                letterSpacing: "0.26em",
                color: "#FFFFFF",
              }}
            >
              <span style={{ width: "28px", height: "1px", background: "#C9B79C" }} />
              ONE STOP · COMPLETE SOLUTIONS
            </span>
            <h2
              style={{
                margin: "4px 0 6px",
                fontSize: "min(27px, 6vw)",
                lineHeight: "1.4",
                fontWeight: "300",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "linear-gradient(100deg,#F3E6CC 0%,#C9B79C 45%,#E9D8B8 70%,#AC9F96 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Work that defines <span style={{ display: "block" }}>our expertise.</span>
            </h2>
            <div
              aria-live="polite"
              className="glass-dark"
              style={{
                borderRadius: "22px",
                padding: "22px 22px 20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "12px", letterSpacing: "0.16em", color: "#C9BEB5" }}>
                {v.galSvcNum} · {v.galRoom}
              </span>
              <h3
                style={{
                  margin: "0",
                  fontSize: "22px",
                  lineHeight: "1.25",
                  fontWeight: "500",
                  letterSpacing: "-0.01em",
                }}
              >
                {v.galTitle}
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "300",
                  lineHeight: "1.65",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                {v.galDesc}
              </p>
              <ul
                style={{
                  margin: "4px 0 0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                {v.galPts.map((pt: any, ptIdx: number) => (
                  <Fragment key={ptIdx}>
                    <li
                      style={{ display: "flex", gap: "10px", fontSize: "14px", lineHeight: "1.45", color: "#FFFFFF" }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#C9BEB5"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: "none", marginTop: "3px" }}
                      >
                        <path d="M5 12l4 4 10-10" />
                      </svg>
                      <span>{pt.t}</span>
                    </li>
                  </Fragment>
                ))}
              </ul>
            </div>
            <a
              href="#enquiry"
              className="glass"
              style={{
                alignSelf: "flex-start",
                color: "#FFFFFF",
                padding: "11px 18px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              Talk to an expert →
            </a>
          </div>
          <div
            ref={v.galRef}
            className="m-gal"
            style={{
              flex: "1 1 560px",
              minWidth: "0",
              position: "relative",
              height: "500px",
              perspective: "1800px",
              perspectiveOrigin: "40% 50%",
            }}
          >
            {v.galSlides.map((g: any, gIdx: number) => (
              <Fragment key={gIdx}>
                <figure
                  onClick={g.pick}
                  className="m-galfig"
                  style={{
                    position: "absolute",
                    left: "4%",
                    top: "7%",
                    width: "70%",
                    aspectRatio: "16 / 10",
                    margin: "0",
                    borderRadius: "18px",
                    padding: "9px",
                    boxSizing: "border-box",
                    background:
                      "linear-gradient(140deg, rgba(255,255,255,0.32), rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.18))",
                    border: "1px solid rgba(255,255,255,0.28)",
                    boxShadow: "0 50px 90px -30px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.4)",
                    transformStyle: "preserve-3d",
                    transform: g.tf,
                    opacity: g.op,
                    zIndex: g.z,
                    cursor: g.cur,
                    pointerEvents: g.pe,
                    transition: "transform 1.25s cubic-bezier(.65,0,.2,1), opacity .9s ease",
                  }}
                >
                  <img
                    src={g.img}
                    alt={g.alt}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "11px",
                    }}
                  />
                </figure>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px 24px",
            paddingTop: "18px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            position: "relative",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0",
              top: "-1px",
              height: "1px",
              background: "#C9BEB5",
              width: v.galProg,
              transition: "width 1s cubic-bezier(.65,0,.2,1)",
            }}
          />
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", minWidth: "0" }}>
            <span style={{ fontSize: "12px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.6)" }}>
              {v.galNum}
            </span>
            <span style={{ fontSize: "22px", fontWeight: "300", letterSpacing: "-0.01em" }}>{v.galTitle}</span>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>{v.galRoom}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              aria-label="Previous service"
              onClick={v.galPrev}
              className="es-gbtn"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.04)",
                color: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: v.galPrevOp,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next service"
              onClick={v.galNext}
              className="es-gbtn"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.04)",
                color: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: v.galNextOp,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={v.galOpen}
              className="es-gbtn"
              style={{
                height: "42px",
                padding: "0 16px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.04)",
                color: "#FFFFFF",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "12px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Enlarge image
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {v.galLb ? (
        <>
          <div
            role="dialog"
            aria-label="Enlarged image"
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "50",
              background: "rgba(6,8,10,0.92)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "48px",
            }}
          >
            <img
              src={v.galCurImg}
              alt={v.galTitle}
              className="es-rise"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                borderRadius: "16px",
                boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
              }}
            />
            <button
              type="button"
              aria-label="Close"
              onClick={v.galClose}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "46px",
                height: "46px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.08)",
                color: "#FFFFFF",
                cursor: "pointer",
                fontSize: "20px",
              }}
            >
              ×
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}
