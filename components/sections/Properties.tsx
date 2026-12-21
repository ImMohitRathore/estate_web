import { Fragment } from "react";
import type { ViewModel } from "../types";

/* PROPERTIES: dark ambient section, fits one screen */
export default function Properties({ v }: { v: ViewModel }) {
  return (
    <section
      id="properties"
      className="m-sec"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0E1116",
        padding: "56px 40px",
        color: "#FFFFFF",
      }}
    >
      <div aria-hidden="true" className="esp-drift" style={{ position: "absolute", inset: "-60px" }}>
        {v.stack.map((im: any, imIdx: number) => (
          <Fragment key={imIdx}>
            <img
              src={im.img}
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(28px) saturate(115%)",
                opacity: im.bgOp,
                transition: "opacity 1.4s ease",
              }}
            />
          </Fragment>
        ))}
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "linear-gradient(180deg, rgba(10,12,16,0.86) 0%, rgba(10,12,16,0.72) 45%, rgba(10,12,16,0.88) 100%)",
        }}
      />
      <div
        className="esp-in"
        style={{
          position: "relative",
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px 32px",
          }}
        >
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "13px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              <span style={{ width: "32px", height: "1px", background: "#AC9F96" }} />
              {v.propEyebrow}
            </span>
            <h2
              style={{
                margin: "0",
                fontSize: "28px",
                lineHeight: "1.25",
                fontWeight: "300",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              Spaces for every ambition. <span style={{ color: "#AC9F96" }}>Starting rates at a glance.</span>
            </h2>
          </div>
          <div
            style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}
          >
            <div
              role="tablist"
              aria-label="What are you looking for"
              className="glass"
              style={{
                position: "relative",
                display: "flex",
                width: "430px",
                maxWidth: "100%",
                boxSizing: "border-box",
                padding: "5px",
                borderRadius: "999px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "5px",
                  bottom: "5px",
                  left: "5px",
                  width: "calc(50% - 5px)",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                  transform: v.pillTf,
                  transition: "transform .7s cubic-bezier(.65,0,.2,1)",
                }}
              />
              {v.deals.map((f: any, fIdx: number) => (
                <Fragment key={fIdx}>
                  <button
                    type="button"
                    role="tab"
                    className="esp-tab"
                    aria-selected={f.sel}
                    onClick={f.pick}
                    style={{
                      position: "relative",
                      zIndex: "1",
                      flex: "1 1 0",
                      minWidth: "0",
                      border: "0",
                      cursor: "pointer",
                      padding: "11px 10px",
                      borderRadius: "999px",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      fontWeight: "500",
                      whiteSpace: "nowrap",
                      background: "transparent",
                      color: f.fg,
                    }}
                  >
                    {f.label}
                  </button>
                </Fragment>
              ))}
            </div>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)", letterSpacing: "0.03em" }}>
              Rates vary by size <span style={{ color: "#C9BEB5" }}>· Small · Medium · Large · Lavish</span>
            </span>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 44px", alignItems: "flex-start" }}>
          <figure
            style={{
              flex: "0 1 470px",
              minWidth: "280px",
              margin: "0",
              position: "relative",
              aspectRatio: "1 / 1",
              borderRadius: "26px",
              overflow: "hidden",
              background: "#1C1C1E",
              boxShadow: "0 40px 80px -30px rgba(0,0,0,0.6)",
            }}
          >
            {v.stack.map((im: any, imIdx: number) => (
              <Fragment key={imIdx}>
                <div style={{ position: "absolute", inset: "0", opacity: im.op, transition: "opacity 1.1s ease" }}>
                  <img
                    src={im.img}
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: "-40px",
                      width: "calc(100% + 80px)",
                      height: "calc(100% + 80px)",
                      objectFit: "cover",
                      filter: "blur(26px) brightness(.8)",
                    }}
                  />
                  <img
                    src={im.img}
                    alt={im.alt}
                    style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
              </Fragment>
            ))}
            <span
              className="glass-dark"
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "0.12em",
                color: "#FFFFFF",
              }}
            >
              {v.cur.num} <span style={{ color: "rgba(255,255,255,0.55)" }}>/ {v.count}</span>
            </span>
            <span
              className="glass-dark"
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: "500",
                color: "#FFFFFF",
              }}
            >
              {v.dealTag}
            </span>
            <span
              className="glass-dark"
              style={{
                position: "absolute",
                left: "14px",
                bottom: "16px",
                padding: "7px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FFFFFF",
              }}
            >
              {v.cur.name}
            </span>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0",
                bottom: "0",
                height: "3px",
                background: "rgba(255,255,255,0.9)",
                width: v.progW,
                transition: v.progT,
              }}
            />
          </figure>
          <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column" }}>
            {v.cats.map((c: any, cIdx: number) => (
              <Fragment key={cIdx}>
                <div
                  className="esp-row esp-in"
                  style={{
                    position: "relative",
                    borderTop: "1px solid rgba(255,255,255,0.14)",
                    background: c.bg,
                    animationDelay: c.delay,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "-1px",
                      height: "1px",
                      width: "100%",
                      background: "#FFFFFF",
                      transformOrigin: "left",
                      transform: c.line,
                      transition: "transform .9s cubic-bezier(.65,0,.2,1)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={c.pick}
                    aria-expanded={c.sel}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      border: "0",
                      background: "transparent",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      color: "#FFFFFF",
                      padding: "12px 10px 12px 8px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                    }}
                  >
                    <span style={{ flex: "0 0 24px", fontSize: "12px", letterSpacing: "0.12em", color: "#AC9F96" }}>
                      {c.num}
                    </span>
                    <span
                      style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}
                    >
                      <span
                        className="esp-name"
                        style={{ fontSize: "18px", lineHeight: "1.25", fontWeight: c.fw, color: c.fg }}
                      >
                        {c.name}
                      </span>
                      <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)" }}>{c.types}</span>
                    </span>
                    <span
                      style={{
                        flex: "0 0 auto",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: "1px",
                      }}
                    >
                      <span style={{ fontSize: "10px", letterSpacing: "0.14em", color: "rgba(255,255,255,0.55)" }}>
                        ONWARDS
                      </span>
                      <span style={{ fontSize: "15px", fontWeight: "500", color: "#FFFFFF", whiteSpace: "nowrap" }}>
                        {c.p}
                      </span>
                    </span>
                    <span
                      className="esp-arrow"
                      aria-hidden="true"
                      style={{
                        flex: "0 0 34px",
                        height: "34px",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.28)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        transform: c.arrowTf,
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </button>
                  {c.sel ? (
                    <>
                      <div
                        className="esp-in"
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "10px 16px",
                          margin: "0 10px 14px 46px",
                          padding: "10px 12px 10px 14px",
                          borderRadius: "14px",
                          background: "rgba(255,255,255,0.08)",
                          border: "1px solid rgba(255,255,255,0.12)",
                        }}
                      >
                        <div
                          style={{
                            flex: "1 1 220px",
                            minWidth: "0",
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "6px 20px",
                          }}
                        >
                          {c.rows.map((r: any, rIdx: number) => (
                            <Fragment key={rIdx}>
                              <span
                                style={{
                                  display: "flex",
                                  gap: "6px",
                                  fontSize: "12px",
                                  color: "rgba(255,255,255,0.7)",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {r.l}
                                <strong style={{ fontWeight: "600", color: "#FFFFFF" }}>{r.p}</strong>
                              </span>
                            </Fragment>
                          ))}
                        </div>
                        <a
                          href="#enquiry"
                          style={{
                            flex: "0 0 auto",
                            background: "#FFFFFF",
                            color: "#1C1C1E",
                            padding: "8px 14px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          Enquire
                        </a>
                      </div>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
            <p
              style={{
                margin: "0",
                paddingTop: "12px",
                borderTop: "1px solid rgba(255,255,255,0.14)",
                fontSize: "11px",
                lineHeight: "1.6",
                color: "rgba(255,255,255,0.5)",
              }}
            >
              Note: Indicative rates may vary based on location, project type, property size, construction stage &amp; furnishing status.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
