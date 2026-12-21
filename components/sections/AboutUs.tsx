import type { ViewModel } from "../types";

/* WHO WE ARE / VALUES / PHILOSOPHY: editorial zigzag on warm ivory */
export default function AboutUs({ v }: { v: ViewModel }) {
  return (
    <section
      id="who-we-are"
      className="m-sec"
      aria-label="About us"
      style={{ background: "#000000", padding: "136px 40px 128px", color: "#F6F4EF" }}
    >
      <div style={{ maxWidth: "1180px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "120px" }}>
        <div
          className="es-rise"
          style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "flex-start" }}
        >
          <div
            style={{
              flex: "1 1 380px",
              minWidth: "0",
              maxWidth: "470px",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              paddingTop: "8px",
            }}
          >
            <h2
              style={{
                margin: "0",
                fontSize: "min(32px, 7vw)",
                lineHeight: "1.3",
                fontWeight: "300",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "linear-gradient(100deg,#F3E6CC 0%,#C9B79C 45%,#E9D8B8 70%,#AC9F96 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              About us.
            </h2>
            <p
              style={{
                margin: "0",
                fontSize: "15px",
                fontWeight: "300",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.72)",
              }}
            >
              <strong style={{ fontWeight: "500", color: "#F6F4EF" }}>ESTATE STARS</strong> is a RERA-Registered Real
              Estate Consultancy & Advisory Firm, delivering comprehensive real estate solutions across Pune & Mumbai.
            </p>
            <p
              style={{
                margin: "0",
                fontSize: "15px",
                fontWeight: "300",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.72)",
              }}
            >
              Backed by market expertise, industry knowledge and strategic connections, we provide professional
              advisory, verified properties and exclusive opportunities across residential, commercial, industrial and
              land segments.
            </p>
            <p
              style={{
                margin: "0",
                fontSize: "15px",
                fontWeight: "300",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.72)",
              }}
            >
              Driven by trust, transparency and professional excellence, our mission is to create lasting value for
              customers, stakeholders and the community through innovative, sustainable and ethical real estate
              practices.
            </p>
            <a
              href="#enquiry"
              style={{
                alignSelf: "flex-start",
                marginTop: "6px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#F6F4EF",
                borderBottom: "1px solid #F6F4EF",
                paddingBottom: "4px",
              }}
            >
              Start a conversation
            </a>
          </div>
          <figure
            className="es-zoomwrap"
            style={{
              margin: "0",
              flex: "1 1 460px",
              minWidth: "0",
              position: "relative",
              aspectRatio: "1450 / 760",
              overflow: "hidden",
              alignSelf: "center",
              background: "transparent",
            }}
          >
            <video
              src="/media/es-motion-crop.mp4"
              autoPlay={true}
              muted={true}
              loop={true}
              playsInline={true}
              preload="auto"
              aria-label="Estate Stars logo animation"
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
          </figure>
        </div>
        <div
          className="es-rise"
          style={{ display: "flex", flexWrap: "wrap-reverse", gap: "48px 72px", alignItems: "flex-start" }}
        >
          <figure
            className="es-zoomwrap"
            style={{
              margin: "0",
              flex: "1 1 400px",
              minWidth: "0",
              position: "relative",
              aspectRatio: "4 / 5",
              maxHeight: "620px",
              borderRadius: "24px",
              overflow: "hidden",
              marginTop: "80px",
            }}
          >
            <img
              className="es-zoom"
              src="/media/values-conference.jpg"
              alt="Bright modern conference room set up and ready for a meeting"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </figure>
          <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "min(32px, 7vw)",
                lineHeight: "1.3",
                fontWeight: "300",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                background: "linear-gradient(100deg,#F3E6CC 0%,#C9B79C 45%,#E9D8B8 70%,#AC9F96 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Our values.
            </h2>
            <p
              style={{
                margin: "0",
                fontSize: "15px",
                fontWeight: "300",
                lineHeight: "1.8",
                color: "rgba(255,255,255,0.72)",
                maxWidth: "460px",
              }}
            >
              The principles behind every requirement we take on, big or small.
            </p>
            <ul
              style={{ margin: "0", padding: "0", listStyle: "none", borderBottom: "1px solid rgba(255,255,255,0.14)" }}
            >
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>01</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Expert guidance
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  Practical advice shaped by market fundamentals and your exact requirement.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>02</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Market insight
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  Locations, pricing, demand and potential, read clearly before you decide.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>03</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Proactive approach
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  We take the initiative on every requirement instead of waiting for it.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>04</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Trust & transparency
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  Clear terms, honest communication and no surprises along the way.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>05</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Value creation
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  We look for the outcome that creates real value, not just a closed deal.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>06</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Professionalism
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  Discipline, confidentiality and respect for every stakeholder.
                </span>
              </li>
              <li
                style={{
                  padding: "18px 0",
                  borderTop: "1px solid rgba(255,255,255,0.14)",
                  display: "grid",
                  gridTemplateColumns: "34px 1fr",
                  gap: "4px 14px",
                }}
              >
                <span style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}>07</span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#F6F4EF",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Best deal
                </span>
                <span
                  style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                >
                  The right price, every time: fair market value for every property, every deal.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
