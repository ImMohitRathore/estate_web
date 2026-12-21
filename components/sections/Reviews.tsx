import { Fragment } from "react";
import type { ViewModel } from "../types";

/* REVIEWS */
export default function Reviews({ v }: { v: ViewModel }) {
  return (
    <section id="reviews" className="m-sec" style={{ background: "#F6F4EF", padding: "88px 40px", color: "#1C1C1E" }}>
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px 72px",
          alignItems: "center",
        }}
      >
        <div
          className="es-rise"
          style={{ flex: "0 1 360px", minWidth: "260px", display: "flex", flexDirection: "column", gap: "16px" }}
        >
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
            Customer reviews
          </span>
          <h2 style={{ margin: "0", fontSize: "34px", lineHeight: "1.2", fontWeight: "300", letterSpacing: "-0.02em" }}>
            What our clients say.
          </h2>
          <p style={{ margin: "0", fontSize: "15px", fontWeight: "300", lineHeight: "1.7", color: "#3F3C3A" }}>
            Homebuyers, investors, landowners and corporates across Pune & Mumbai.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", paddingTop: "6px" }}>
            <button
              type="button"
              aria-label="Previous review"
              onClick={v.revPrev}
              className="es-navbtn"
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "999px",
                border: "1px solid #D9D2C9",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1C1C1E",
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
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={v.revNext}
              className="es-navbtn"
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "999px",
                border: "1px solid #D9D2C9",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1C1C1E",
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
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
            <span style={{ fontSize: "13px", letterSpacing: "0.12em", color: "#6E6A67", paddingLeft: "6px" }}>
              {v.revNum}
            </span>
          </div>
        </div>
        <div className="m-rev" style={{ flex: "1 1 520px", minWidth: "0", position: "relative", height: "340px" }}>
          {v.revSlides.map((r: any, rIdx: number) => (
            <Fragment key={rIdx}>
              <figure
                className="m-revfig"
                style={{
                  position: "absolute",
                  inset: "0",
                  margin: "0",
                  background: "#FFFFFF",
                  borderRadius: "30px",
                  padding: "40px 44px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "20px",
                  boxShadow: "0 30px 60px -40px rgba(28,28,30,0.35)",
                  opacity: r.op,
                  transform: r.tf,
                  transition: "opacity .8s ease, transform .9s cubic-bezier(.2,.7,.2,1)",
                  pointerEvents: r.pe,
                }}
              >
                <svg width="44" height="34" viewBox="0 0 44 34" fill="#AC9F96" aria-hidden="true">
                  <path d="M0 34V20C0 9 6 2 17 0l2 5c-6 2-9 6-9 12h8v17H0zm25 0V20c0-11 6-18 17-20l2 5c-6 2-9 6-9 12h8v17H25z" />
                </svg>
                <blockquote
                  style={{
                    margin: "0",
                    fontSize: "22px",
                    lineHeight: "1.45",
                    fontWeight: "300",
                    letterSpacing: "-0.01em",
                    color: "#1C1C1E",
                  }}
                >
                  {r.q}
                </blockquote>
                <figcaption
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingTop: "16px",
                    borderTop: "1px solid #ECE8E4",
                  }}
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <strong style={{ fontSize: "15px", fontWeight: "600" }}>{r.name}</strong>
                    <span style={{ fontSize: "13px", color: "#6E6A67" }}>{r.meta}</span>
                  </span>
                  <span style={{ color: "#AC9F96", letterSpacing: "3px", fontSize: "15px" }}>★★★★★</span>
                </figcaption>
              </figure>
            </Fragment>
          ))}
          <div style={{ position: "absolute", left: "44px", bottom: "-28px", display: "flex", gap: "6px" }}>
            {v.revDots.map((d: any, dIdx: number) => (
              <Fragment key={dIdx}>
                <span
                  style={{
                    height: "4px",
                    borderRadius: "999px",
                    background: d.bg,
                    width: d.w,
                    transition: "width .6s ease, background .6s ease",
                  }}
                />
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
