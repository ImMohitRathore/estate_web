import type { ViewModel } from "../types";

const VALUES = [
  { t: "Integrity & transparency", d: "Honest communication, ethical practices and clarity in every interaction." },
  { t: "Customer-centric approach", d: "Understanding individual needs, preferences and objectives." },
  {
    t: "Expertise & market knowledge",
    d: "Applying industry knowledge and market insights to guide informed decisions.",
  },
  { t: "Professional excellence", d: "Upholding high standards of quality, discipline and professionalism." },
  { t: "Proactive approach", d: "Understanding requirements and providing timely, effective assistance." },
  {
    t: "Value-focused solutions",
    d: "Identifying suitable opportunities with a focus on practical and long-term value.",
  },
  {
    t: "Long-term perspective",
    d: "Recognising the lasting impact of real estate decisions and valuing sustainable, future-focused business practices.",
  },
];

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
              About us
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
              <strong style={{ fontWeight: "500", color: "#F6F4EF" }}>ESTATE STARS</strong> is a MahaRERA - Registered
              Real Estate Consultancy & Advisory Firm, delivering comprehensive real estate solutions across Pune &
              Mumbai, Maharashtra, India. Established in 2024, the firm focuses on providing professional guidance and
              integrated solutions across the real estate sector.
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
              Backed by market expertise, industry knowledge and strategic connections, we offer professional advisory,
              verified properties and exclusive opportunities across residential, commercial, industrial and land
              segments.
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
              We aim to enhance the real estate experience through innovation, customer-focused practices and
              sustainable development, creating meaningful value for customers, stakeholders and the community.
            </p>
            <button
              type="button"
              onClick={v.knowTgl}
              aria-expanded={v.knowOpen}
              style={{
                alignSelf: "flex-start",
                marginTop: "6px",
                padding: "13px 24px",
                borderRadius: "999px",
                border: "1px solid rgba(201,183,156,0.55)",
                background: "transparent",
                color: "#F6F4EF",
                fontFamily: "inherit",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              {v.knowLbl}
            </button>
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
        {v.knowOpen ? (
          <div
            className="es-rise"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "28px 72px",
              alignItems: "flex-start",
              padding: "44px 0",
              borderTop: "1px solid rgba(201,183,156,0.35)",
              borderBottom: "1px solid rgba(201,183,156,0.35)",
            }}
          >
            <div
              style={{
                flex: "1 1 300px",
                minWidth: "0",
                maxWidth: "470px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <p
                style={{
                  margin: "0 0 6px",
                  fontSize: "12px",
                  letterSpacing: "0.28em",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                ABOUT THE FOUNDER
              </p>
              <h3
                style={{
                  margin: "0",
                  fontSize: "30px",
                  lineHeight: "1.2",
                  fontWeight: "300",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: "#F6F4EF",
                }}
              >
                Sahil Sasar
              </h3>
              <p style={{ margin: "0", fontSize: "14px", letterSpacing: "0.06em", color: "#C9B79C" }}>
                Founder & Director
              </p>
            </div>
            <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
              <p
                style={{
                  margin: "0",
                  fontSize: "15px",
                  fontWeight: "300",
                  lineHeight: "1.8",
                  color: "rgba(255,255,255,0.72)",
                }}
              >
                Sahil Sasar is an Entrepreneur and Real Estate Expert with hands-on industry experience and a strong
                understanding of Maharashtra’s evolving property market, particularly Pune and Mumbai. Driven by his
                entrepreneurial vision, he established ESTATE STARS to pursue opportunities and build meaningful
                professional relationships across the real estate sector.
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
                With expertise in land acquisition, residential and commercial transactions, investment opportunities
                and real estate development, he brings a practical, market-oriented approach to identifying strategic
                prospects. Based in Pune, his professional network with landowners, developers and industry stakeholders
                provides access to distinctive property opportunities.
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
                His vision is to contribute to the evolving real estate industry through progressive thinking, strategic
                partnerships, professional excellence and long-term value creation.
              </p>
            </div>
          </div>
        ) : null}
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
              Our values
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
              The core principles that shape our approach to real estate.
            </p>
            <ul
              style={{ margin: "0", padding: "0", listStyle: "none", borderBottom: "1px solid rgba(255,255,255,0.14)" }}
            >
              {VALUES.map((val, i) => (
                <li
                  key={val.t}
                  style={{
                    padding: "18px 0",
                    borderTop: "1px solid rgba(255,255,255,0.14)",
                    display: "grid",
                    gridTemplateColumns: "34px 1fr",
                    gap: "4px 14px",
                  }}
                >
                  <span
                    style={{ gridRow: "span 2", fontSize: "12px", color: "#C9B79C", paddingTop: "3px" }}
                  >{`0${i + 1}`}</span>
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#F6F4EF",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {val.t}
                  </span>
                  <span
                    style={{ fontSize: "14px", fontWeight: "300", lineHeight: "1.65", color: "rgba(255,255,255,0.6)" }}
                  >
                    {val.d}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
