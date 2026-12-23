import { Fragment } from "react";
import type { ViewModel } from "../types";

/* Scrolling words. The list is rendered 3 times so the loop is seamless. */
const WORDS = [
  "RERA CERTIFIED",
  "EXPERT GUIDANCE",
  "MARKET INSIGHTS",
  "VERIFIED OPPORTUNITIES",
  "PROACTIVE APPROACH",
  "BEST DEALS",
  "TRUST & TRANSPARENCY",
  "PROFESSIONAL EXCELLENCE",
  "PERSONALISED SOLUTIONS",
  "VALUE CREATION",
  "SEAMLESS EXECUTION",
  "INTEGRITY",
  "CUSTOMER-CENTRIC APPROACH",
  "LONG-TERM PERSPECTIVE",
];

export default function Marquee({ v }: { v: ViewModel }) {
  return (
    <section
      aria-label="ESTATE STARS"
      className="m-marq"
      style={{ background: "#FFFFFF", padding: "40px 0", overflow: "hidden" }}
    >
      <div
        ref={v.marqueeRef}
        style={{
          display: "flex",
          alignItems: "center",
          width: "max-content",
          gap: "30px",
          willChange: "transform",
          fontFamily: "'Outfit', 'Montserrat', sans-serif",
          fontSize: "58px",
          fontWeight: "500",
          letterSpacing: "0.05em",
          lineHeight: "1.15",
          color: "#FFFFFF",
          textShadow:
            "2.20px 0.00px 0 #1C1C1E, 2.13px 0.57px 0 #1C1C1E, 1.91px 1.10px 0 #1C1C1E, 1.56px 1.56px 0 #1C1C1E, 1.10px 1.91px 0 #1C1C1E, 0.57px 2.13px 0 #1C1C1E, 0.00px 2.20px 0 #1C1C1E, -0.57px 2.13px 0 #1C1C1E, -1.10px 1.91px 0 #1C1C1E, -1.56px 1.56px 0 #1C1C1E, -1.91px 1.10px 0 #1C1C1E, -2.13px 0.57px 0 #1C1C1E, -2.20px 0.00px 0 #1C1C1E, -2.13px -0.57px 0 #1C1C1E, -1.91px -1.10px 0 #1C1C1E, -1.56px -1.56px 0 #1C1C1E, -1.10px -1.91px 0 #1C1C1E, -0.57px -2.13px 0 #1C1C1E, -0.00px -2.20px 0 #1C1C1E, 0.57px -2.13px 0 #1C1C1E, 1.10px -1.91px 0 #1C1C1E, 1.56px -1.56px 0 #1C1C1E, 1.91px -1.10px 0 #1C1C1E, 2.13px -0.57px 0 #1C1C1E",
          whiteSpace: "nowrap",
        }}
      >
        {[0, 1, 2].map((copy) =>
          WORDS.map((w) => (
            <Fragment key={copy + w}>
              <span aria-hidden={copy > 0 ? true : undefined}>{w}</span>
              <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
                ✦
              </span>
            </Fragment>
          )),
        )}
      </div>
    </section>
  );
}
