import type { ViewModel } from "../types";

/* RENT OR BUY: photo and text side by side, zigzag */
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
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <article
            style={{
              display: "flex",
              flexWrap: "wrap",
              borderRadius: "28px",
              overflow: "hidden",
              background: "#F6F4EF",
            }}
          >
            <div
              className="es-zoomwrap"
              style={{
                flex: "1.15 1 420px",
                minWidth: "0",
                minHeight: "min(420px, 72vw)",
                position: "relative",
                overflow: "hidden",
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
                  objectPosition: "50% 62%",
                }}
              />
            </div>
            <div
              className="m-rb-body"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "44px 48px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "18px",
              }}
            >
              <p style={{ margin: "0", fontSize: "15px", color: "#6E6A67" }}>
                From <strong style={{ fontSize: "22px", fontWeight: "600", color: "#1C1C1E" }}>₹15K</strong> / month
              </p>
              <h3
                style={{
                  margin: "0",
                  fontSize: "min(38px, 8vw)",
                  lineHeight: "1.15",
                  fontWeight: "300",
                  letterSpacing: "-0.02em",
                }}
              >
                Rent a home
              </h3>
              <p style={{ margin: "0", fontSize: "16px", fontWeight: "300", lineHeight: "1.7", color: "#3F3C3A" }}>
                Just a deposit and monthly rent. Stay flexible while you settle in.
              </p>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Low upfront cost</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Flexible 11-month terms</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Best under 3 years</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Verified, ready-to-move homes</span>
                </li>
              </ul>
              <a
                href="#enquiry"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "6px",
                  background: "#1C1C1E",
                  color: "#FFFFFF",
                  padding: "14px 24px",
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
            style={{
              display: "flex",
              flexWrap: "wrap-reverse",
              borderRadius: "28px",
              overflow: "hidden",
              background: "#F6F4EF",
            }}
          >
            <div
              className="m-rb-body"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "44px 48px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "18px",
              }}
            >
              <p style={{ margin: "0", fontSize: "15px", color: "#6E6A67" }}>
                From <strong style={{ fontSize: "22px", fontWeight: "600", color: "#1C1C1E" }}>₹25 Lakh</strong>
              </p>
              <h3
                style={{
                  margin: "0",
                  fontSize: "min(38px, 8vw)",
                  lineHeight: "1.15",
                  fontWeight: "300",
                  letterSpacing: "-0.02em",
                }}
              >
                Own your home
              </h3>
              <p style={{ margin: "0", fontSize: "16px", fontWeight: "300", lineHeight: "1.7", color: "#3F3C3A" }}>
                Your EMI builds an asset in your name, for the long run.
              </p>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Down Payment + Flexible EMI</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Builds your own asset</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Home-loan tax benefits</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#AC9F96"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                  <span>Best for 5+ years</span>
                </li>
              </ul>
              <a
                href="#enquiry"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "6px",
                  background: "#1C1C1E",
                  color: "#FFFFFF",
                  padding: "14px 24px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                Explore homes to buy
              </a>
            </div>
            <div
              className="es-zoomwrap"
              style={{
                flex: "1.15 1 420px",
                minWidth: "0",
                minHeight: "min(420px, 72vw)",
                position: "relative",
                overflow: "hidden",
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
