import { Fragment } from "react";
import type { ViewModel } from "../types";

/* ENQUIRY + CONTACT */
export default function Contact({ v }: { v: ViewModel }) {
  return (
    <section
      id="enquiry"
      className="m-sec"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0E1116",
        padding: "88px 40px 0",
        color: "#FFFFFF",
      }}
    >
      <div
        aria-hidden="true"
        className="es-kb"
        style={{
          position: "absolute",
          inset: "-40px",
          backgroundImage: "url(/media/bg-pool.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "linear-gradient(180deg, rgba(10,12,16,0.78) 0%, rgba(10,12,16,0.86) 60%, rgba(10,12,16,0.96) 100%)",
        }}
      />
      <div
        id="contact"
        style={{
          position: "relative",
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px 64px",
          alignItems: "stretch",
        }}
      >
        <div
          className="es-rise"
          style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "13px",
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.72)",
            }}
          >
            <span style={{ width: "32px", height: "1px", background: "#AC9F96" }} />
            CONTACT US
          </span>
          <h2
            style={{
              margin: "0",
              fontSize: "38px",
              lineHeight: "1.15",
              fontWeight: "300",
              letterSpacing: "0.01em",
              textTransform: "uppercase",
            }}
          >
            Let’s find your star property!
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: "1 1 auto",
              borderTop: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            <a
              href="tel:+918080510055"
              className="es-crow"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(255,255,255,0.14)",
                color: "#FFFFFF",
              }}
            >
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Office</span>
                <span style={{ fontSize: "20px", fontWeight: "400" }}>+91 80805 10055</span>
              </span>
              <span
                className="es-crow-ico"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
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
            </a>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0 24px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <span style={{ flex: "1 1 100%", fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Alternative</span>
              <a href="tel:+919270290055" style={{ fontSize: "16px", color: "#FFFFFF" }}>
                +91 92702 90055
              </a>
              <a href="tel:+919270790055" style={{ fontSize: "16px", color: "#FFFFFF" }}>
                +91 92707 90055
              </a>
            </div>
            <a
              href="mailto:connect@estatestars.in"
              className="es-crow"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(255,255,255,0.14)",
                color: "#FFFFFF",
              }}
            >
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Email</span>
                <span style={{ fontSize: "20px", fontWeight: "400" }}>connect@estatestars.in</span>
              </span>
              <span
                className="es-crow-ico"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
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
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sasar+Plaza,+S.No.+47/1,+Baner+Sus+Main+Road,+Pune+411021"
              target="_blank"
              rel="noopener"
              className="es-crow"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(255,255,255,0.14)",
                color: "#FFFFFF",
              }}
            >
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Office address</span>
                <span style={{ fontSize: "14px", lineHeight: "1.6", color: "rgba(255,255,255,0.88)" }}>
                  Office No. 101, 1st Floor, Sasar Plaza,
                  <br />
                  S.No. 47/1, Near Baner–Sus Main Road,
                  <br />
                  Pune, Maharashtra 411021
                </span>
              </span>
              <span
                className="es-crow-ico"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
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
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sasar+Plaza,+S.No.+47/1,+Baner+Sus+Main+Road,+Pune+411021"
              target="_blank"
              rel="noopener"
              aria-label="Open Estate Stars office in Google Maps"
              className="es-zoomwrap"
              style={{
                flex: "1 1 auto",
                marginTop: "18px",
                minHeight: "190px",
                position: "relative",
                display: "block",
                borderRadius: "22px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.14)",
                background: "#15181D",
                color: "#FFFFFF",
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 600 300"
                preserveAspectRatio="xMidYMid slice"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              >
                <g fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1">
                  <path d="M0 20 H600" />
                  <path d="M0 60 H600" />
                  <path d="M0 100 H600" />
                  <path d="M0 140 H600" />
                  <path d="M0 180 H600" />
                  <path d="M0 220 H600" />
                  <path d="M0 260 H600" />
                  <path d="M30 0 V300" />
                  <path d="M90 0 V300" />
                  <path d="M150 0 V300" />
                  <path d="M210 0 V300" />
                  <path d="M270 0 V300" />
                  <path d="M330 0 V300" />
                  <path d="M390 0 V300" />
                  <path d="M450 0 V300" />
                  <path d="M510 0 V300" />
                  <path d="M570 0 V300" />
                </g>
                <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="6" strokeLinecap="round">
                  <path d="M-20 210 C120 190 220 120 330 140 S520 90 640 60" />
                  <path d="M180 -20 C200 90 260 200 240 320" />
                </g>
                <path
                  d="M-20 210 C120 190 220 120 330 140 S520 90 640 60"
                  fill="none"
                  stroke="#C9B79C"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  opacity="0.7"
                />
                <g fill="rgba(255,255,255,0.05)">
                  <rect x="380" y="170" width="120" height="70" rx="10" />
                  <rect x="60" y="40" width="90" height="60" rx="10" />
                  <rect x="420" y="20" width="70" height="50" rx="10" />
                </g>
              </svg>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "46%",
                  transform: "translate(-50%,-100%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  className="es-float"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50% 50% 50% 0",
                    transform: "rotate(-45deg)",
                    background: "linear-gradient(135deg,#E9D8B8,#C9B79C)",
                    boxShadow: "0 10px 30px rgba(201,183,156,0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#15181D" }} />
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "46%",
                  width: "70px",
                  height: "22px",
                  transform: "translate(-50%,-30%)",
                  borderRadius: "50%",
                  border: "1px solid rgba(201,183,156,0.5)",
                }}
              />
              <span
                className="glass-dark"
                style={{
                  position: "absolute",
                  left: "16px",
                  right: "16px",
                  bottom: "16px",
                  borderRadius: "16px",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "500" }}>Office No. 101, Sasar Plaza</span>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.65)" }}>
                    Near Baner–Sus Main Road, Pune 411021
                  </span>
                </span>
                <span
                  style={{
                    flex: "none",
                    background: "#FFFFFF",
                    color: "#1C1C1E",
                    padding: "9px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  Open in Google Maps
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </span>
            </a>
          </div>
        </div>
        <form
          aria-label="Enquiry form"
          onSubmit={v.enqSubmit}
          className="es-rise es-enq"
          style={{
            flex: "1 1 480px",
            minWidth: "0",
            position: "relative",
            borderRadius: "28px",
            padding: "36px 36px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "26px",
            background: "linear-gradient(155deg, rgba(28,30,36,0.78) 0%, rgba(14,16,20,0.86) 100%)",
            WebkitBackdropFilter: "blur(24px)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(201,183,156,0.28)",
            boxShadow: "0 40px 90px -40px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)",
            animationDelay: ".12s",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "36px",
              right: "36px",
              top: "0",
              height: "1px",
              background: "linear-gradient(90deg, transparent, #C9B79C, transparent)",
            }}
          />
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "0.28em", color: "#C9B79C" }}>PRIVATE CONSULTATION</span>
              <h3
                style={{ margin: "0", fontSize: "26px", fontWeight: "300", letterSpacing: "-0.01em", color: "#FFFFFF" }}
              >
                Send{" "}
                <span
                  className="es-goldtext"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: "500",
                    fontSize: "32px",
                  }}
                >
                  Enquiry
                </span>
              </h3>
            </div>
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="#C9B79C"
              aria-hidden="true"
              className="es-spin"
              style={{ opacity: "0.8" }}
            >
              <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
            </svg>
          </div>
          <div
            className="m-1col"
            style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "22px 28px" }}
          >
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              FULL NAME
              <input
                type="text"
                name="name"
                required={true}
                autoComplete="name"
                className="es-line"
                placeholder="Your Name"
              />
            </label>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              MOBILE NUMBER
              <input
                type="tel"
                name="phone"
                required={true}
                autoComplete="tel"
                className="es-line"
                placeholder="+91 98xxx xxxxx"
              />
            </label>
          </div>
          <fieldset style={{ margin: "0", padding: "0", border: "0" }}>
            <legend
              style={{
                padding: "0",
                marginBottom: "10px",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              I'M INTERESTED IN
            </legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {v.enqInt.map((o: any, oIdx: number) => (
                <Fragment key={oIdx}>
                  <button
                    type="button"
                    aria-pressed={o.sel}
                    onClick={o.pick}
                    className="es-chip"
                    style={{
                      border: `1px solid ${o.bd}`,
                      background: o.bg,
                      color: o.fg,
                      padding: "9px 16px",
                      borderRadius: "999px",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    {o.l}
                  </button>
                </Fragment>
              ))}
            </div>
          </fieldset>
          <fieldset style={{ margin: "0", padding: "0", border: "0" }}>
            <legend
              style={{
                padding: "0",
                marginBottom: "10px",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(255,255,255,0.55)",
              }}
            >
              CITY
            </legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {v.enqCity.map((o: any, oIdx: number) => (
                <Fragment key={oIdx}>
                  <button
                    type="button"
                    aria-pressed={o.sel}
                    onClick={o.pick}
                    className="es-chip"
                    style={{
                      border: `1px solid ${o.bd}`,
                      background: o.bg,
                      color: o.fg,
                      padding: "9px 18px",
                      borderRadius: "999px",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    {o.l}
                  </button>
                </Fragment>
              ))}
            </div>
          </fieldset>
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              fontSize: "11px",
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            YOUR REQUIREMENT
            <textarea
              rows={2}
              name="message"
              className="es-line"
              placeholder="e.g. 3 BHK in Baner or Balewadi, budget around ₹1.2 Cr, ready to move."
              style={{ resize: "vertical" }}
            />
          </label>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
            }}
          >
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>
              Your details stay private with ESTATE STARS.
            </span>
            <button
              type="submit"
              disabled={!!v.enqBusy}
              className="es-gold-btn"
              style={{
                height: "52px",
                padding: "0 28px",
                border: "0",
                borderRadius: "999px",
                background: "linear-gradient(100deg, #E9D8B8 0%, #C9B79C 55%, #AC9F96 100%)",
                color: "#1C1C1E",
                fontFamily: "inherit",
                fontWeight: "600",
                fontSize: "14px",
                letterSpacing: "0.04em",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {v.enqBtn}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <p aria-live="polite" style={{ margin: "0", fontSize: "13px", color: v.enqMsgC }}>
            {v.enqMsg}
          </p>
        </form>
      </div>
      <div style={{ height: "88px" }} />
    </section>
  );
}
