import type { ViewModel } from "../types";

/* RENT OR BUY: photos and comparison table */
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
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          <div
            className="m-cmp-ph"
            style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "22px", minWidth: "0" }}>
              <div
                className="es-zoomwrap"
                style={{ height: "min(440px, 62vw)", borderRadius: "28px", overflow: "hidden" }}
              >
                <img
                  className="es-zoom"
                  src="/media/rent-living-day.jpg"
                  alt="Bright furnished living room with a balcony and green city view"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 62%",
                    display: "block",
                  }}
                />
              </div>
              <h3
                style={{
                  margin: "0",
                  textAlign: "center",
                  fontSize: "min(38px, 5.4vw)",
                  lineHeight: "1.15",
                  fontWeight: "300",
                  letterSpacing: "-0.02em",
                }}
              >
                Rent a home
              </h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px", minWidth: "0" }}>
              <div
                className="es-zoomwrap"
                style={{ height: "min(440px, 62vw)", borderRadius: "28px", overflow: "hidden" }}
              >
                <img
                  className="es-zoom"
                  src="/media/buy-home-day.jpg"
                  alt="Modern stone and wood home with an open gate and front garden in morning light"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 45%",
                    display: "block",
                  }}
                />
              </div>
              <h3
                style={{
                  margin: "0",
                  textAlign: "center",
                  fontSize: "min(38px, 5.4vw)",
                  lineHeight: "1.15",
                  fontWeight: "300",
                  letterSpacing: "-0.02em",
                }}
              >
                Own your home
              </h3>
            </div>
          </div>
          <div role="table" aria-label="Rent and buy compared" style={{ borderBottom: "1px solid #ECE7E3" }}>
            <div
              role="row"
              className="m-cmp"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 24px",
                padding: "20px 0",
                borderTop: "1px solid #ECE7E3",
              }}
            >
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                <strong style={{ fontSize: "22px", fontWeight: "600" }}>₹15 K</strong> / Month
              </span>
              <span
                role="rowheader"
                className="m-cmp-l"
                style={{ textAlign: "center", fontSize: "13px", color: "#6E6A67" }}
              >
                Starting From
              </span>
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                <strong style={{ fontSize: "22px", fontWeight: "600" }}>₹25 Lakh</strong>
              </span>
            </div>
            <div
              role="row"
              className="m-cmp"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 24px",
                padding: "20px 0",
                borderTop: "1px solid #ECE7E3",
              }}
            >
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Just a Deposit
              </span>
              <span
                role="rowheader"
                className="m-cmp-l"
                style={{ textAlign: "center", fontSize: "13px", color: "#6E6A67" }}
              >
                Upfront
              </span>
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Down Payment + Flexible EMI
              </span>
            </div>
            <div
              role="row"
              className="m-cmp"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 24px",
                padding: "20px 0",
                borderTop: "1px solid #ECE7E3",
              }}
            >
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Under 3 Years
              </span>
              <span
                role="rowheader"
                className="m-cmp-l"
                style={{ textAlign: "center", fontSize: "13px", color: "#6E6A67" }}
              >
                Best For
              </span>
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                5+ Years
              </span>
            </div>
            <div
              role="row"
              className="m-cmp"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 24px",
                padding: "20px 0",
                borderTop: "1px solid #ECE7E3",
              }}
            >
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Flexible 11-Month Terms
              </span>
              <span
                role="rowheader"
                className="m-cmp-l"
                style={{ textAlign: "center", fontSize: "13px", color: "#6E6A67" }}
              >
                What You Get
              </span>
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                A Long-Term Asset in Your Name
              </span>
            </div>
            <div
              role="row"
              className="m-cmp"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 24px",
                padding: "20px 0",
                borderTop: "1px solid #ECE7E3",
              }}
            >
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Low Upfront Cost, Verified Ready-to-Move Homes
              </span>
              <span
                role="rowheader"
                className="m-cmp-l"
                style={{ textAlign: "center", fontSize: "13px", color: "#6E6A67" }}
              >
                Benefits
              </span>
              <span role="cell" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.5", minWidth: "0" }}>
                Home-Loan Tax Benefits, Value Appreciation
              </span>
            </div>
          </div>
          <div
            className="m-cmp"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 150px minmax(0, 1fr)",
              alignItems: "center",
              gap: "0 24px",
            }}
          >
            <a
              href="#enquiry"
              style={{
                justifySelf: "center",
                textAlign: "center",
                background: "#1C1C1E",
                color: "#FFFFFF",
                padding: "15px 28px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Find a rental
            </a>
            <span className="m-cmp-l" aria-hidden="true"></span>
            <a
              href="#enquiry"
              style={{
                justifySelf: "center",
                textAlign: "center",
                background: "#1C1C1E",
                color: "#FFFFFF",
                padding: "15px 28px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Explore homes to buy
            </a>
          </div>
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
