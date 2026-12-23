import type { ViewModel } from "../types";

/* BRANDS: minimal one-row logo marquee */
export default function Brands({ v }: { v: ViewModel }) {
  return (
    <section
      id="brands"
      className="m-sec"
      aria-label="Brands we have worked with"
      style={{
        background: "#FFFFFF",
        padding: "56px 0 60px",
        color: "#1C1C1E",
        borderTop: "1px solid #F0EBE6",
        borderBottom: "1px solid #F0EBE6",
      }}
    >
      <p
        style={{ margin: "0 0 30px", textAlign: "center", fontSize: "12px", letterSpacing: "0.28em", color: "#AC9F96" }}
      >
        TRUSTED BY LEADING BRANDS
      </p>
      <div className="es-brandmask" style={{ overflow: "hidden" }}>
        <div className="es-brandrow" style={{ display: "flex", alignItems: "center", width: "max-content" }}>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/tata.png"
              alt="Tata Group"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/amazon.png"
              alt="Amazon"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/bigbasket.png"
              alt="BigBasket"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/blinkit.png"
              alt="Blinkit"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zudio.png"
              alt="Zudio"
              style={{ height: "22px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/bluedart.png"
              alt="Blue Dart"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/burgerking.png"
              alt="Burger King"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/delhivery.png"
              alt="Delhivery"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/abfrl.png"
              alt="Aditya Birla Group"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/dominos.png"
              alt="Domino's"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/fabindia.png"
              alt="Fabindia"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/haldirams.png"
              alt="Haldiram's"
              style={{ height: "36px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/mcdonalds.png"
              alt="McDonald's"
              style={{ height: "38px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/hdfc.png"
              alt="HDFC Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/icici.png"
              alt="ICICI Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kfc.png"
              alt="KFC"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/starbucks.png"
              alt="Starbucks"
              style={{ height: "42px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kotak.png"
              alt="Kotak Mahindra Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/lenskart.png"
              alt="Lenskart"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/mahindra.png"
              alt="Mahindra"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zepto.png"
              alt="Zepto"
              style={{ height: "28px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/maxfashion.png"
              alt="Max Fashion"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/swiggy.png"
              alt="Swiggy"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/tanishq.png"
              alt="Tanishq"
              style={{ height: "36px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zomato.png"
              alt="Zomato"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/reliance.png"
              alt="Reliance"
              style={{ height: "38px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kannukichai.png"
              alt="Kannu Ki Chai"
              style={{ height: "22px", width: "auto", maxWidth: "200px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/tata.png"
              alt="Tata Group"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/amazon.png"
              alt="Amazon"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/bigbasket.png"
              alt="BigBasket"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/blinkit.png"
              alt="Blinkit"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zudio.png"
              alt="Zudio"
              style={{ height: "22px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/bluedart.png"
              alt="Blue Dart"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/burgerking.png"
              alt="Burger King"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/delhivery.png"
              alt="Delhivery"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/abfrl.png"
              alt="Aditya Birla Group"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/dominos.png"
              alt="Domino's"
              style={{ height: "44px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/fabindia.png"
              alt="Fabindia"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/haldirams.png"
              alt="Haldiram's"
              style={{ height: "36px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/mcdonalds.png"
              alt="McDonald's"
              style={{ height: "38px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/hdfc.png"
              alt="HDFC Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/icici.png"
              alt="ICICI Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kfc.png"
              alt="KFC"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/starbucks.png"
              alt="Starbucks"
              style={{ height: "42px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kotak.png"
              alt="Kotak Mahindra Bank"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/lenskart.png"
              alt="Lenskart"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/mahindra.png"
              alt="Mahindra"
              style={{ height: "22px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zepto.png"
              alt="Zepto"
              style={{ height: "28px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/maxfashion.png"
              alt="Max Fashion"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/swiggy.png"
              alt="Swiggy"
              style={{ height: "30px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/tanishq.png"
              alt="Tanishq"
              style={{ height: "36px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/zomato.png"
              alt="Zomato"
              style={{ height: "40px", width: "auto", maxWidth: "150px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/reliance.png"
              alt="Reliance"
              style={{ height: "38px", width: "auto", maxWidth: "160px", objectFit: "contain" }}
            />
          </span>
          <span
            className="es-brand"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 52px",
              height: "56px",
              borderRight: "1px solid #ECE7E3",
            }}
          >
            <img
              src="/media/kannukichai.png"
              alt="Kannu Ki Chai"
              style={{ height: "22px", width: "auto", maxWidth: "200px", objectFit: "contain" }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
