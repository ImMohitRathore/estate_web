import type { ViewModel } from "../types";

/* FOOTER */
export default function Footer({ v }: { v: ViewModel }) {
  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: "radial-gradient(120% 90% at 50% 0%, #141821 0%, #0A0C10 60%)",
        color: "rgba(255,255,255,0.6)",
        padding: "88px 40px 32px",
        borderTop: "1px solid rgba(201,183,156,0.18)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px" }}
        >
          <a href="#top" aria-label="ESTATE STARS home">
            <img
              src="/media/logo-full-tag-white.png"
              alt="ESTATE STARS, Real Estate Experts"
              style={{ width: "min(420px, 82vw)", height: "auto", display: "block" }}
            />
          </a>
          <p
            style={{
              margin: "0",
              maxWidth: "520px",
              fontSize: "15px",
              fontWeight: "300",
              lineHeight: "1.8",
              color: "rgba(255,255,255,0.62)",
            }}
          >
            RERA-Registered Real Estate Consultancy & Advisory Firm,
            <br />
            delivering comprehensive real estate solutions.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "4px" }}>
            <a
              href="tel:+918080510055"
              aria-label="Call ESTATE STARS"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 22px",
                borderRadius: "999px",
                background: "#F6F4EF",
                color: "#1C1C1E",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call
            </a>
            <a
              href="https://wa.me/918080510055"
              target="_blank"
              rel="noopener"
              aria-label="Message ESTATE STARS on WhatsApp"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 22px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.28)",
                color: "#FFFFFF",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Message
            </a>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "6px" }}>
            <a
              href="https://www.instagram.com/estate_stars/"
              target="_blank"
              rel="noopener"
              aria-label="ESTATE STARS on Instagram"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "42px",
                height: "42px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#FFFFFF",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/estatestars/"
              target="_blank"
              rel="noopener"
              aria-label="ESTATE STARS on LinkedIn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "42px",
                height: "42px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#FFFFFF",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75z" />
              </svg>
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          style={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(201,183,156,0.6), transparent)",
          }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 48px" }}>
          <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <p
              style={{
                margin: "0 0 18px",
                fontSize: "11px",
                letterSpacing: "0.28em",
                color: "#C9B79C",
                fontWeight: "500",
              }}
            >
              EXPLORE
            </p>
            <a href="#properties" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Properties
            </a>
            <a href="#who-we-are" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              About
            </a>
            <a href="#rent-or-buy" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Compare
            </a>
            <a href="#interiors" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Services
            </a>
            <a href="#owners" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Owner
            </a>
            <a href="#why" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Why Us
            </a>
            <a href="#contact" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Contact
            </a>
          </div>
          <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <p
              style={{
                margin: "0 0 18px",
                fontSize: "11px",
                letterSpacing: "0.28em",
                color: "#C9B79C",
                fontWeight: "500",
              }}
            >
              DEALING IN
            </p>
            <span style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>Plot</span>
            <span style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>Residential</span>
            <span style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>Commercial</span>
            <span style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>Industrial</span>
          </div>
          <div style={{ flex: "1.4 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <p
              style={{
                margin: "0 0 18px",
                fontSize: "11px",
                letterSpacing: "0.28em",
                color: "#C9B79C",
                fontWeight: "500",
              }}
            >
              CONTACT
            </p>
            <a
              href="tel:+918080510055"
              style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}
            >
              +91 80805 10055
            </a>
            <a
              href="tel:+919270290055"
              style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}
            >
              +91 92702 90055
            </a>
            <a
              href="tel:+919270790055"
              style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}
            >
              +91 92707 90055
            </a>
            <a
              href="mailto:connect@estatestars.in"
              style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}
            >
              connect@estatestars.in
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sasar+Plaza,+S.No.+47/1,+Baner+Sus+Main+Road,+Pune+411021"
              target="_blank"
              rel="noopener"
              style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}
            >
              Office No. 101, 1st Floor, Sasar Plaza, S.No. 47/1, Near Baner–Sus Main Road, Pune, Maharashtra 411021
            </a>
          </div>
          <div style={{ flex: "1 1 180px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <p
              style={{
                margin: "0 0 18px",
                fontSize: "11px",
                letterSpacing: "0.28em",
                color: "#C9B79C",
                fontWeight: "500",
              }}
            >
              GET STARTED
            </p>
            <a href="#enquiry" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Book a site visit
            </a>
            <a href="#owners" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              List your property
            </a>
            <a href="#enquiry" style={{ color: "rgba(255,255,255,0.72)", fontSize: "14px", lineHeight: "1.5" }}>
              Share your requirement
            </a>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            fontSize: "12px",
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>© 2026 ESTATE STARS. All rights reserved.</span>
          <span>RERA certified · Pune & Mumbai</span>
        </div>
      </div>
    </footer>
  );
}
