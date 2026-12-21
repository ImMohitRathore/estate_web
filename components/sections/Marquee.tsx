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
          fontSize: "56px",
          fontWeight: "800",
          letterSpacing: "-0.01em",
          lineHeight: "1.15",
          color: "#1C1C1E",
          whiteSpace: "nowrap",
        }}
      >
        <span>EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span>RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">EXPERT GUIDANCE</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">MARKET INSIGHTS</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">TRUST</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">TRANSPARENCY</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">BEST DEAL</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">PROFESSIONALISM</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">VALUE CREATION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">SEAMLESS EXECUTION</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">PROACTIVE APPROACH</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
        <span aria-hidden="true">RERA CERTIFIED</span>
        <span aria-hidden="true" style={{ color: "#AC9F96", fontSize: "18px" }}>
          ✦
        </span>
      </div>
    </section>
  );
}
