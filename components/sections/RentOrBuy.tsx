import type { ViewModel } from "../types";

/* RENT OR BUY: photos and comparison table */
export default function RentOrBuy({ v }: { v: ViewModel }) {
  return (
    <section
      id="rent-or-buy"
      className="m-sec"
      aria-label="Rent or buy"
      style={{ background: "#FFFFFF", padding: "88px 40px", color: "#1C1C1E" }}
    >
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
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
              fontSize: "15px",
              fontWeight: "300",
              lineHeight: "1.7",
              color: "#6E6A67",
              maxWidth: "400px",
            }}
          >
            Two ways to your next home. Compare them at a glance, then talk to us for the numbers on your budget.
          </p>
        </div>
        <div
          className="m-cmp"
          style={{
            display: "grid",
            gridTemplateColumns: "310px minmax(0, 1fr) 310px",
            gridTemplateAreas: "'a t b'",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          <figure
            className="es-zoomwrap m-cmp-a"
            style={{
              gridArea: "a",
              margin: "0",
              position: "relative",
              minHeight: "400px",
              borderRadius: "26px",
              overflow: "hidden",
              background: "#EDE8E3",
            }}
          >
            <img
              className="es-zoom"
              src="/media/rent-living-wide.jpg"
              alt="Bright living room with a cream sofa, wooden coffee table, ceiling fan and a green balcony with city view"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 50%",
              }}
            />
            <figcaption
              className="glass-dark"
              style={{
                position: "absolute",
                left: "14px",
                bottom: "14px",
                padding: "7px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FFFFFF",
              }}
            >
              Rent
            </figcaption>
          </figure>
          <div
            style={{
              gridArea: "t",
              minWidth: "0",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "18px",
              padding: "26px 20px",
              borderRadius: "26px",
              background: "#F6F4EF",
            }}
          >
            <div
              className="m-cmp-row"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                alignItems: "center",
                gap: "0 12px",
              }}
            >
              <h3 style={{ margin: "0", textAlign: "center", fontSize: "16px", lineHeight: "1.25", fontWeight: "500" }}>
                RENT
              </h3>
              <span
                className="m-cmp-or"
                style={{
                  textAlign: "center",
                  fontSize: "9.5px",
                  fontWeight: "500",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#6E6A67",
                }}
              >
                Comparison
              </span>
              <h3 style={{ margin: "0", textAlign: "center", fontSize: "16px", lineHeight: "1.25", fontWeight: "500" }}>
                BUY
              </h3>
            </div>
            <div role="table" aria-label="Rent and buy compared" style={{ borderBottom: "1px solid #E4DED7" }}>
              <div
                role="row"
                className="m-cmp-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                  alignItems: "center",
                  gap: "0 12px",
                  padding: "10px 0",
                  minHeight: "52px",
                  boxSizing: "border-box",
                  borderTop: "1px solid #E4DED7",
                }}
              >
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Security Deposit
                </span>
                <span
                  role="rowheader"
                  className="m-cmp-l"
                  style={{
                    textAlign: "center",
                    fontSize: "9.5px",
                    lineHeight: "1.4",
                    fontWeight: "500",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6E6A67",
                  }}
                >
                  Initial Investment
                </span>
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Down Payment
                </span>
              </div>
              <div
                role="row"
                className="m-cmp-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                  alignItems: "center",
                  gap: "0 12px",
                  padding: "10px 0",
                  minHeight: "52px",
                  boxSizing: "border-box",
                  borderTop: "1px solid #E4DED7",
                }}
              >
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Monthly Rental Payments
                </span>
                <span
                  role="rowheader"
                  className="m-cmp-l"
                  style={{
                    textAlign: "center",
                    fontSize: "9.5px",
                    lineHeight: "1.4",
                    fontWeight: "500",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6E6A67",
                  }}
                >
                  Monthly Commitment
                </span>
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Flexible Home Loan EMI
                </span>
              </div>
              <div
                role="row"
                className="m-cmp-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                  alignItems: "center",
                  gap: "0 12px",
                  padding: "10px 0",
                  minHeight: "52px",
                  boxSizing: "border-box",
                  borderTop: "1px solid #E4DED7",
                }}
              >
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Right to Use the Property
                </span>
                <span
                  role="rowheader"
                  className="m-cmp-l"
                  style={{
                    textAlign: "center",
                    fontSize: "9.5px",
                    lineHeight: "1.4",
                    fontWeight: "500",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6E6A67",
                  }}
                >
                  Property Ownership
                </span>
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Ownership Rights
                </span>
              </div>
              <div
                role="row"
                className="m-cmp-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                  alignItems: "center",
                  gap: "0 12px",
                  padding: "10px 0",
                  minHeight: "52px",
                  boxSizing: "border-box",
                  borderTop: "1px solid #E4DED7",
                }}
              >
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Greater Freedom to Relocate
                </span>
                <span
                  role="rowheader"
                  className="m-cmp-l"
                  style={{
                    textAlign: "center",
                    fontSize: "9.5px",
                    lineHeight: "1.4",
                    fontWeight: "500",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6E6A67",
                  }}
                >
                  Flexibility
                </span>
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Long-Term Settlement
                </span>
              </div>
              <div
                role="row"
                className="m-cmp-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 98px minmax(0, 1fr)",
                  alignItems: "center",
                  gap: "0 12px",
                  padding: "10px 0",
                  minHeight: "52px",
                  boxSizing: "border-box",
                  borderTop: "1px solid #E4DED7",
                }}
              >
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Lower Initial Financial Commitment
                </span>
                <span
                  role="rowheader"
                  className="m-cmp-l"
                  style={{
                    textAlign: "center",
                    fontSize: "9.5px",
                    lineHeight: "1.4",
                    fontWeight: "500",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6E6A67",
                  }}
                >
                  Long-Term Benefits
                </span>
                <span
                  role="cell"
                  style={{ textAlign: "center", fontSize: "12.5px", lineHeight: "1.45", fontWeight: "400" }}
                >
                  Potential Asset Appreciation
                </span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              <a
                href="#enquiry"
                style={{
                  textAlign: "center",
                  padding: "12px 20px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "500",
                  border: "1px solid #1C1C1E",
                  color: "#1C1C1E",
                }}
              >
                Find a rental
              </a>
              <a
                href="#enquiry"
                style={{
                  textAlign: "center",
                  padding: "12px 20px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "500",
                  border: "1px solid #1C1C1E",
                  background: "#1C1C1E",
                  color: "#FFFFFF",
                }}
              >
                Explore homes
              </a>
            </div>
          </div>
          <figure
            className="es-zoomwrap m-cmp-b"
            style={{
              gridArea: "b",
              margin: "0",
              position: "relative",
              minHeight: "400px",
              borderRadius: "26px",
              overflow: "hidden",
              background: "#EDE8E3",
            }}
          >
            <img
              className="es-zoom"
              src="/media/buy-home-wide.jpg"
              alt="Modern white two-storey home with glass balconies, a green lawn and a stepping-stone path"
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 50%",
              }}
            />
            <figcaption
              className="glass-dark"
              style={{
                position: "absolute",
                left: "14px",
                bottom: "14px",
                padding: "7px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FFFFFF",
              }}
            >
              Buy
            </figcaption>
          </figure>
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
