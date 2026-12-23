import { Fragment } from "react";
import type { ViewModel } from "../types";

/* WHY CHOOSE US: pinned scroll story over high-rise backdrops */
export default function WhyChooseUs({ v }: { v: ViewModel }) {
  return (
    <section
      id="why"
      ref={v.whyRef}
      aria-label="Why choose us"
      style={{ position: "relative", height: "4536px", background: "#0A0B0E", color: "#FFFFFF" }}
    >
      <div
        ref={v.whyStageRef}
        style={{ position: "sticky", top: "0", height: "min(100vh, 880px)", minHeight: "640px", overflow: "hidden" }}
      >
        {v.whyBgs.map((b: any, bIdx: number) => (
          <Fragment key={bIdx}>
            <div
              aria-hidden="true"
              style={{ position: "absolute", inset: "0", opacity: b.op, transition: "opacity 1.6s ease" }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  top: "12%",
                  bottom: "0",
                  backgroundImage: `url(${b.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center top",
                }}
              />
            </div>
          </Fragment>
        ))}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            background:
              "radial-gradient(90% 80% at 50% 65%, rgba(8,9,12,0) 0%, rgba(8,9,12,0.25) 70%, rgba(8,9,12,0.6) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            background:
              "linear-gradient(180deg, #0A0B0E 0%, #0A0B0E 14%, rgba(10,11,14,0.82) 30%, rgba(10,11,14,0.35) 48%, rgba(10,11,14,0) 62%, rgba(10,11,14,0) 86%, rgba(10,11,14,0.85) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "40px",
            right: "40px",
            top: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "11px",
            letterSpacing: "0.24em",
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ width: "32px", height: "1px", background: "#C9B79C" }} />
            WHY CHOOSE US
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            SCROLL TO EXPLORE
            <svg
              className="es-float"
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
        <nav
          aria-label="Why choose us steps"
          className="m-hide"
          style={{
            position: "absolute",
            left: "40px",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {v.whyTicks.map((t: any, tIdx: number) => (
            <Fragment key={tIdx}>
              <button
                type="button"
                aria-label={t.label}
                onClick={t.go}
                style={{
                  border: "0",
                  padding: "6px 0",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "#FFFFFF",
                  fontFamily: "inherit",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: "1px",
                    width: t.w,
                    background: t.c,
                    transition: "width .7s cubic-bezier(.65,0,.2,1), background .7s ease",
                  }}
                />
                <span
                  style={{ fontSize: "11px", letterSpacing: "0.14em", opacity: t.op, transition: "opacity .6s ease" }}
                >
                  {t.n}
                </span>
              </button>
            </Fragment>
          ))}
        </nav>
        <div
          className="m-why-pad"
          style={{
            position: "absolute",
            inset: "0",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "0 120px",
          }}
        >
          <div style={{ position: "relative", width: "100%", maxWidth: "860px", height: "320px", marginTop: "84px" }}>
            {v.whySteps.map((w: any, wIdx: number) => (
              <Fragment key={wIdx}>
                <div
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: "16px",
                    opacity: w.op,
                    transform: w.tf,
                    filter: w.blur,
                    transition: "opacity 1s ease, transform 1.1s cubic-bezier(.2,.7,.2,1), filter 1s ease",
                    pointerEvents: "none",
                  }}
                >
                  {w.intro ? (
                    <>
                      <span style={{ fontSize: "12px", letterSpacing: "0.32em", color: "#C9B79C" }}>
                        ESTATE STARS · PUNE & MUMBAI
                      </span>
                      <h2
                        className="m-why-h"
                        style={{
                          margin: "0",
                          fontSize: "min(38px, 3.6vw)",
                          lineHeight: "1.2",
                          fontWeight: "300",
                          letterSpacing: "0.03em",
                          textTransform: "uppercase",
                          whiteSpace: "nowrap",
                        }}
                      >
                        One-stop real estate solutions!
                      </h2>
                      <p
                        style={{
                          margin: "0",
                          maxWidth: "520px",
                          fontSize: "15px",
                          fontWeight: "300",
                          lineHeight: "1.7",
                          color: "rgba(255,255,255,0.75)",
                        }}
                      >
                        Ten guiding principles that define our expertise and approach to delivering exceptional real
                        estate solutions.
                      </p>
                    </>
                  ) : null}
                  {w.point ? (
                    <>
                      <span style={{ fontSize: "12px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.6)" }}>
                        PRINCIPLE {w.n}
                      </span>
                      <span
                        className="es-goldtext m-why-t"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontStyle: "italic",
                          fontWeight: "500",
                          fontSize: "min(64px, 8vw)",
                          lineHeight: "1.05",
                          letterSpacing: "0.03em",
                          textTransform: "uppercase",
                        }}
                      >
                        {w.t}
                      </span>
                      <svg
                        width="220"
                        height="8"
                        viewBox="0 0 220 8"
                        fill="none"
                        aria-hidden="true"
                        style={{ margin: "-12px 0 -8px" }}
                      >
                        <defs>
                          <linearGradient id="esWhyLine" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stopColor="#C9B79C" stopOpacity="0" />
                            <stop offset=".5" stopColor="#C9B79C" />
                            <stop offset="1" stopColor="#C9B79C" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 4 H 220"
                          stroke="url(#esWhyLine)"
                          strokeWidth="1"
                          strokeDasharray="260"
                          strokeDashoffset={w.dash}
                          style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(.65,0,.2,1) .2s" }}
                        />
                      </svg>
                      <p
                        style={{
                          margin: "0",
                          maxWidth: "520px",
                          fontSize: "17px",
                          fontWeight: "300",
                          lineHeight: "1.7",
                          color: "rgba(255,255,255,0.85)",
                        }}
                      >
                        {w.d}
                      </p>
                    </>
                  ) : null}
                  {w.values ? (
                    <>
                      <span
                        className="es-goldtext m-why-t"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontStyle: "italic",
                          fontWeight: "500",
                          fontSize: "min(56px, 7.5vw)",
                          lineHeight: "1.08",
                          letterSpacing: "0.03em",
                          textAlign: "center",
                          textTransform: "uppercase",
                        }}
                      >
                        Customer Centric Approach
                      </span>
                      <p
                        style={{
                          margin: "0",
                          maxWidth: "520px",
                          fontSize: "17px",
                          fontWeight: "300",
                          lineHeight: "1.7",
                          color: "rgba(255,255,255,0.85)",
                        }}
                      >
                        Your needs, budget and goals come first, at every step of the journey.
                      </p>
                      <a
                        href="#enquiry"
                        style={{
                          pointerEvents: "auto",
                          marginTop: "10px",
                          background: "#FFFFFF",
                          color: "#1C1C1E",
                          padding: "12px 22px",
                          borderRadius: "999px",
                          fontSize: "13px",
                          fontWeight: "600",
                        }}
                      >
                        Call Expert
                      </a>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: "40px",
            right: "40px",
            bottom: "30px",
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: "11px",
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          <span>{v.whyNum}</span>
          <span style={{ position: "relative", flex: "1 1 auto", height: "1px", background: "rgba(255,255,255,0.18)" }}>
            <span
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                height: "1px",
                background: "#C9B79C",
                width: v.whyProg,
                transition: "width 1s cubic-bezier(.65,0,.2,1)",
              }}
            />
          </span>
          <span>{v.whyLabel}</span>
        </div>
      </div>
    </section>
  );
}
