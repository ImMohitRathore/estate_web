import type { ViewModel } from "../types";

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
          letterSpacing: "0.07em",
          lineHeight: "1.15",
          color: "#FFFFFF",
          textShadow: "3.40px 0.00px 0 #1C1C1E, 3.33px 0.66px 0 #1C1C1E, 3.14px 1.30px 0 #1C1C1E, 2.83px 1.89px 0 #1C1C1E, 2.40px 2.40px 0 #1C1C1E, 1.89px 2.83px 0 #1C1C1E, 1.30px 3.14px 0 #1C1C1E, 0.66px 3.33px 0 #1C1C1E, 0.00px 3.40px 0 #1C1C1E, -0.66px 3.33px 0 #1C1C1E, -1.30px 3.14px 0 #1C1C1E, -1.89px 2.83px 0 #1C1C1E, -2.40px 2.40px 0 #1C1C1E, -2.83px 1.89px 0 #1C1C1E, -3.14px 1.30px 0 #1C1C1E, -3.33px 0.66px 0 #1C1C1E, -3.40px 0.00px 0 #1C1C1E, -3.33px -0.66px 0 #1C1C1E, -3.14px -1.30px 0 #1C1C1E, -2.83px -1.89px 0 #1C1C1E, -2.40px -2.40px 0 #1C1C1E, -1.89px -2.83px 0 #1C1C1E, -1.30px -3.14px 0 #1C1C1E, -0.66px -3.33px 0 #1C1C1E, -0.00px -3.40px 0 #1C1C1E, 0.66px -3.33px 0 #1C1C1E, 1.30px -3.14px 0 #1C1C1E, 1.89px -2.83px 0 #1C1C1E, 2.40px -2.40px 0 #1C1C1E, 2.83px -1.89px 0 #1C1C1E, 3.14px -1.30px 0 #1C1C1E, 3.33px -0.66px 0 #1C1C1E",
          whiteSpace: "nowrap",
        }}
      >
        <span>EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span>RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
        <span aria-hidden="true">RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px", textShadow: "none" }}>
          ✦
        </span>
      </div>
    </section>
  );
}
