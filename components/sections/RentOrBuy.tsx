import type { ViewModel } from "../types";

/* RENT OR BUY: split image panels, glass details */
export default function RentOrBuy({ v }: { v: ViewModel }) {
  return (
    <section
      id="rent-or-buy"
      className="m-sec"
      aria-label="Rent or buy"
      style={{ background: "#FFFFFF", padding: "104px 40px", color: "#1C1C1E" }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "44px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px 60px",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontSize: "min(32px, 7vw)",
              lineHeight: "1.35",
              fontWeight: "300",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              maxWidth: "640px",
            }}
          >
            Rent or buy? Choose what fits your next move.
          </h2>
          <p
            style={{
              margin: "0",
              fontSize: "16px",
              fontWeight: "300",
              lineHeight: "1.8",
              color: "#6E6A67",
              maxWidth: "400px",
            }}
          >
            Two ways to your next home. Compare them at a glance, then talk to us for the numbers on your budget.
          </p>
        </div>
        <div className="rb-wrap" style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <article
            className="rb-col es-zoomwrap"
            style={{
              position: "relative",
              minWidth: "300px",
              height: "540px",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0E1116",
            }}
          >
            <img
              className="es-zoom"
              src="/media/rent-living-day.jpg"
              alt="Bright furnished living room with a balcony and green city view"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 60%",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(180deg, rgba(10,12,16,0.18) 0%, rgba(10,12,16,0) 20%, rgba(10,12,16,0.62) 52%, rgba(10,12,16,0.88) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "22px",
                left: "22px",
                right: "22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span
                className="glass"
                style={{
                  padding: "9px 18px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#FFFFFF",
                }}
              >
                Rent
              </span>
              <span
                className="glass"
                style={{ padding: "9px 16px", borderRadius: "999px", fontSize: "13px", color: "#FFFFFF" }}
              >
                From <strong style={{ fontWeight: "500" }}>₹ 10–15K / month</strong>
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: "30px",
                right: "30px",
                bottom: "30px",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1",
                  fontWeight: "300",
                  letterSpacing: "-0.03em",
                  textShadow: "0 2px 16px rgba(0,0,0,0.35)",
                }}
              >
                Rent a home
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "15px",
                  fontWeight: "300",
                  lineHeight: "1.6",
                  color: "rgba(255,255,255,0.9)",
                  maxWidth: "460px",
                }}
              >
                Just a deposit and monthly rent. Stay flexible while you settle in.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Low upfront cost
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Flexible 11-month terms
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Best under 3 years
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Verified, ready-to-move homes
                </span>
              </div>
              <a
                href="#enquiry"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "6px",
                  background: "#FFFFFF",
                  color: "#1C1C1E",
                  padding: "14px 22px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                Find a rental
              </a>
            </div>
          </article>
          <article
            className="rb-col es-zoomwrap"
            style={{
              position: "relative",
              minWidth: "300px",
              height: "540px",
              borderRadius: "32px",
              overflow: "hidden",
              background: "#0E1116",
            }}
          >
            <img
              className="es-zoom"
              src="/media/buy-home-day.jpg"
              alt="Modern stone and wood home with an open gate and front garden in morning light"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 45%",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(180deg, rgba(10,12,16,0.18) 0%, rgba(10,12,16,0) 20%, rgba(10,12,16,0.62) 52%, rgba(10,12,16,0.88) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "22px",
                left: "22px",
                right: "22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span
                className="glass"
                style={{
                  padding: "9px 18px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#FFFFFF",
                }}
              >
                Buy
              </span>
              <span
                className="glass"
                style={{ padding: "9px 16px", borderRadius: "999px", fontSize: "13px", color: "#FFFFFF" }}
              >
                From <strong style={{ fontWeight: "500" }}>₹ 25 Lakh</strong>
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: "30px",
                right: "30px",
                bottom: "30px",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1",
                  fontWeight: "300",
                  letterSpacing: "-0.03em",
                  textShadow: "0 2px 16px rgba(0,0,0,0.35)",
                }}
              >
                Own your home
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "15px",
                  fontWeight: "300",
                  lineHeight: "1.6",
                  color: "rgba(255,255,255,0.9)",
                  maxWidth: "460px",
                }}
              >
                Your EMI builds an asset in your name, for the long run.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Builds your own asset
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Home-loan tax benefits
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Best for 5+ years
                </span>
                <span
                  className="glass-dark"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "#FFFFFF",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  Value appreciation over time
                </span>
              </div>
              <a
                href="#enquiry"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "6px",
                  background: "#FFFFFF",
                  color: "#1C1C1E",
                  padding: "14px 22px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                Explore homes to buy
              </a>
            </div>
          </article>
        </div>
        <p style={{ margin: "0", alignSelf: "center", fontSize: "15px", fontWeight: "300", color: "#6E6A67" }}>
          Not sure yet?{" "}
          <a
            href="#enquiry"
            style={{ color: "#1C1C1E", fontWeight: "500", borderBottom: "1px solid #AC9F96", paddingBottom: "2px" }}
          >
            Talk to an expert
          </a>{" "}
          and we'll run the numbers with you.
        </p>
      </div>
    </section>
  );
}
