import { Fragment } from "react";
import type { ViewModel } from "../types";

/* OWNERS */
export default function Owners({ v }: { v: ViewModel }) {
  return (
    <section id="owners" className="m-sec" style={{ background: "#FFFFFF", padding: "88px 40px", color: "#1C1C1E" }}>
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          borderRadius: "32px",
          overflow: "hidden",
          background: "#0E1116",
          boxShadow: "0 50px 100px -50px rgba(14,17,22,0.6)",
        }}
      >
        <div
          className="m-own-img"
          style={{ flex: "1 1 460px", minWidth: "0", position: "relative", minHeight: "520px", overflow: "hidden" }}
        >
          <img
            src="/media/owners-rent.jpg"
            alt="Owner handing house keys to a young couple renting a furnished apartment"
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 35%",
              opacity: v.ownRentOp,
              transition: "opacity .7s ease",
            }}
          />
          <img
            src="/media/owners-sell.jpg"
            alt="Seller shaking hands with a buyer family in front of a luxury villa"
            style={{
              position: "absolute",
              inset: "0",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 40%",
              opacity: v.ownSellOp,
              transition: "opacity .7s ease",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "0",
              background:
                "linear-gradient(180deg, rgba(10,12,16,0.15) 0%, rgba(10,12,16,0.1) 45%, rgba(10,12,16,0.75) 100%)",
            }}
          />
          <span
            className="glass-dark es-float"
            style={{
              position: "absolute",
              top: "22px",
              left: "22px",
              padding: "9px 16px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "500",
              color: "#FFFFFF",
              letterSpacing: "0.14em",
            }}
          >
            FOR PROPERTY OWNERS
          </span>
          <div
            className="glass-dark"
            style={{
              position: "absolute",
              left: "22px",
              maxWidth: "calc(100% - 44px)",
              boxSizing: "border-box",
              bottom: "22px",
              borderRadius: "20px",
              padding: "16px 20px",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <span style={{ fontSize: "11px", letterSpacing: "0.2em", color: "#C9BEB5" }}>RENT YOUR PROPERTY WITH</span>
            <span style={{ fontSize: "30px", lineHeight: "1.1", fontWeight: "300", letterSpacing: "-0.02em" }}>
              Hassle-free service
            </span>
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>
              with expert support from listing to handover.
            </span>
          </div>
        </div>
        <div
          className="m-own-body"
          style={{
            flex: "1 1 460px",
            minWidth: "0",
            padding: "44px 44px 40px",
            color: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <div
            role="tablist"
            aria-label="Owner service"
            className="glass"
            style={{
              position: "relative",
              alignSelf: "flex-start",
              display: "flex",
              width: "300px",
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
                transform: v.ownPill,
                transition: "transform .7s cubic-bezier(.65,0,.2,1)",
              }}
            />
            {v.ownTabs.map((t: any, tIdx: number) => (
              <Fragment key={tIdx}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={t.sel}
                  onClick={t.pick}
                  style={{
                    position: "relative",
                    zIndex: "1",
                    flex: "1 1 0",
                    border: "0",
                    background: "transparent",
                    cursor: "pointer",
                    padding: "10px 12px",
                    borderRadius: "999px",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    fontWeight: "500",
                    whiteSpace: "nowrap",
                    color: t.fg,
                    transition: "color .5s ease",
                  }}
                >
                  {t.label}
                </button>
              </Fragment>
            ))}
          </div>
          <h2 style={{ margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "300", letterSpacing: "-0.02em" }}>
            {v.ownTitle}
          </h2>
          <p
            style={{
              margin: "0",
              fontSize: "15px",
              fontWeight: "300",
              lineHeight: "1.7",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Our Property Management team takes care of it end to end, so you save time, get the right price and stay
            stress-free.
          </p>
          <ol
            className="m-1col"
            style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "10px",
            }}
          >
            {v.ownSteps.map((st: any, stIdx: number) => (
              <Fragment key={stIdx}>
                <li
                  className="es-step"
                  style={{
                    border: "1px solid rgba(255,255,255,0.14)",
                    borderRadius: "18px",
                    padding: "14px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <span style={{ fontSize: "12px", letterSpacing: "0.14em", color: "#AC9F96" }}>{st.n}</span>
                  <span style={{ fontSize: "15px", fontWeight: "500" }}>{st.t}</span>
                </li>
              </Fragment>
            ))}
          </ol>
          <form
            aria-label="List your property"
            onSubmit={v.ownSubmit}
            className="m-1col"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "10px",
              paddingTop: "4px",
            }}
          >
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Your Name
              <input
                type="text"
                name="name"
                required={true}
                autoComplete="name"
                className="es-own-in"
                placeholder="Full Name"
                style={{
                  height: "44px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  padding: "0 14px",
                  background: "rgba(255,255,255,0.08)",
                  color: "#FFFFFF",
                  fontFamily: "inherit",
                  fontSize: "14px",
                }}
              />
            </label>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Mobile Number
              <input
                type="tel"
                name="phone"
                required={true}
                autoComplete="tel"
                className="es-own-in"
                placeholder="+91 98xxx xxxxx"
                style={{
                  height: "44px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  padding: "0 14px",
                  background: "rgba(255,255,255,0.08)",
                  color: "#FFFFFF",
                  fontFamily: "inherit",
                  fontSize: "14px",
                }}
              />
            </label>
            <label
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Property Details
              <textarea
                rows={4}
                name="message"
                className="es-own-in"
                placeholder={
                  "Location, project name, property type, configuration, property size, furnishing, expectations.\nProperty type e.g. Flat, Shop, Office, Warehouse"
                }
                style={{
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  background: "rgba(255,255,255,0.08)",
                  color: "#FFFFFF",
                  fontFamily: "inherit",
                  fontSize: "14px",
                  lineHeight: "1.5",
                  resize: "vertical",
                }}
              />
            </label>
            <button
              type="submit"
              disabled={!!v.ownBusy}
              style={{
                gridColumn: "1 / -1",
                height: "48px",
                border: "0",
                borderRadius: "999px",
                background: "#FFFFFF",
                color: "#1C1C1E",
                fontFamily: "inherit",
                fontWeight: "600",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              {v.ownBtn}
            </button>
            <p aria-live="polite" style={{ gridColumn: "1 / -1", margin: "0", fontSize: "13px", color: v.ownMsgC }}>
              {v.ownMsg}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
