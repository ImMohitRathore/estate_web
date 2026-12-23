import type { ViewModel } from "../types";

/* HERO: clean daylight banner, iPhone-style glass, text kept on the empty left sky */
export default function Hero({ v }: { v: ViewModel }) {
  return (
    <section
      id="top"
      className="m-hero"
      style={{
        position: "relative",
        aspectRatio: "16 / 9",
        minHeight: "640px",
        overflow: "hidden",
        color: "#FFFFFF",
        background: "#1C1C1E",
      }}
    >
      <video
        ref={v.heroVideoRef}
        autoPlay={true}
        muted={true}
        loop={true}
        playsInline={true}
        preload="auto"
        poster="/media/drone2-poster.jpg"
        aria-hidden="true"
        style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
      >
        <source src="/media/drone2-0.5x.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="m-hero-fade"
        style={{
          position: "absolute",
          inset: "0",
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.86) 0%, rgba(255,255,255,0.68) 24%, rgba(255,255,255,0.3) 40%, rgba(255,255,255,0) 54%)",
        }}
      />
      <header
        style={{
          position: "relative",
          width: "100%",
          boxSizing: "border-box",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "24px 40px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <a href="#top" aria-label="ESTATE STARS home">
          <img src="/media/logo-es-dark.png" alt="ESTATE STARS logo" style={{ height: "60px", width: "auto" }} />
        </a>
        <nav
          aria-label="Main"
          className="glass m-nav"
          style={{
            background: "rgba(255,255,255,0.62)",
            borderColor: "rgba(255,255,255,0.8)",
            display: "flex",
            flexWrap: "wrap",
            gap: "4px",
            padding: "6px",
            borderRadius: "999px",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          <a href="#properties" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Properties
          </a>
          <a href="#who-we-are" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            About
          </a>
          <a href="#rent-or-buy" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Compare
          </a>
          <a href="#interiors" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Services
          </a>
          <a href="#owners" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Owner
          </a>
          <a href="#why" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Why Us
          </a>
          <a href="#contact" style={{ color: "#1C1C1E", padding: "10px 16px", borderRadius: "999px" }}>
            Contact
          </a>
        </nav>
        <span aria-hidden="true" className="m-hide" style={{ width: "60px" }} />
      </header>
      <div
        className="m-hero-txt"
        style={{
          position: "absolute",
          left: "0",
          right: "0",
          top: "31%",
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 48px",
          boxSizing: "border-box",
        }}
      >
        <div
          className="m-hero-in"
          style={{
            width: "min(38vw, 540px)",
            minWidth: "300px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <img src="/media/logo-full-dark.png" alt="ESTATE STARS" style={{ width: "100%", height: "auto" }} />
          <p
            style={{
              margin: "0",
              fontWeight: "300",
              fontSize: "22px",
              lineHeight: "1.2",
              letterSpacing: "0.32em",
              color: "#6E6A67",
            }}
          >
            REAL ESTATE EXPERTS
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "8px" }}>
            <a
              href="#enquiry"
              style={{
                background: "#1C1C1E",
                color: "#FFFFFF",
                padding: "15px 26px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Talk to an expert
            </a>
            <a
              href="#about"
              style={{
                border: "1px solid rgba(28,28,30,0.35)",
                background: "rgba(255,255,255,0.5)",
                color: "#1C1C1E",
                padding: "14px 26px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              Know more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
