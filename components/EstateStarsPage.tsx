"use client";

/**
 * ESTATE STARS home page.
 * All page behaviour (auto-rotating words, property tabs, Why-us scroll story,
 * expertise gallery, reviews, forms) lives in this component. Each section's
 * markup lives in ./sections and reads its values from `v`.
 */
import { Component } from "react";
import { saveEnquiry } from "@/lib/enquiries";
import type { ViewModel } from "./types";
import Hero from "./sections/Hero";
import LookingFor from "./sections/LookingFor";
import Properties from "./sections/Properties";
import Marquee from "./sections/Marquee";
import AboutUs from "./sections/AboutUs";
import RentOrBuy from "./sections/RentOrBuy";
import Expertise from "./sections/Expertise";
import Brands from "./sections/Brands";
import Owners from "./sections/Owners";
import WhyChooseUs from "./sections/WhyChooseUs";
import Developers from "./sections/Developers";
import Reviews from "./sections/Reviews";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import WhatsappFloat from "./sections/WhatsappFloat";

export default class EstateStarsPage extends Component<Record<string, never>, any> {
  [key: string]: any;
  state: any = {};

  componentDidMount() {
    this._lfStart();
    this._go(0);
    this._rev(0);
    this._onWhy = () => this._whyCalc();
    window.addEventListener("scroll", this._onWhy, { passive: true });
    window.addEventListener("resize", this._onWhy);
    setTimeout(this._onWhy, 50);
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    this._x = 0;
    this._boost = 0;
    this._lastY = window.scrollY || 0;
    this._t = performance.now();
    this._onScroll = () => {
      const y = window.scrollY || 0;
      this._boost = Math.min(900, this._boost + Math.abs(y - this._lastY) * 6);
      this._lastY = y;
    };
    window.addEventListener("scroll", this._onScroll, { passive: true });
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this._t) / 1000);
      this._t = now;
      const el = this._mq;
      const half = el ? el.children.length / 3 : 0;
      if (el && half >= 1) {
        const unit = el.children[half].offsetLeft - el.children[0].offsetLeft;
        this._x -= (110 + this._boost) * dt;
        if (unit > 0 && -this._x >= unit) this._x += unit;
        el.style.transform = "translate3d(" + this._x + "px,0,0)";
      }
      this._boost *= Math.pow(0.04, dt);
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  componentWillUnmount() {
    clearTimeout(this._lfT);
    clearInterval(this._lfT);
    cancelAnimationFrame(this._raf);
    window.removeEventListener("scroll", this._onScroll);
    clearTimeout(this._pt);
    clearTimeout(this._pt2);
    clearTimeout(this._rt);
    window.removeEventListener("scroll", this._onWhy);
    window.removeEventListener("resize", this._onWhy);
    if (this._gel && this._onGW) this._gel.removeEventListener("wheel", this._onGW);
  }
  _cats(deal) {
    const R = (l, p, u?) => ({ l: l, p: p + (u ? " " + u : "") });
    if (deal === "rent")
      return [
        {
          name: "Land & Plot",
          types: "Open land · Build-to-suit",
          p: "₹5 per Sq.Ft.",
          u: "onwards",
          rows: [R("Starting from", "₹5", "per Sq.Ft. / Month"), R("Up to", "₹100", "per Sq.Ft. / Month")],
          img: "/media/vp-plot-land.jpg",
          alt: "Empty premium plot between luxury villas with hills behind",
        },
        {
          name: "Residential",
          types: "Studio · 1 to 6 BHK · Simplex · Duplex · Penthouse",
          p: "₹15 K",
          u: "onwards",
          rows: [R("Starting from", "₹15 K", "/ Month"), R("Up to", "₹10 Lakh", "/ Month")],
          img: "/media/residential-tower.jpg",
          alt: "Premium residential tower with a landscaped entrance and pool at sunset",
        },
        {
          name: "Independent Properties",
          types: "Bungalow · Row house · Villa",
          p: "₹50 K",
          u: "onwards",
          rows: [R("Starting from", "₹50 K", "/ Month"), R("Up to", "₹10 Lakh", "/ Month")],
          img: "/media/villa-pool-day.jpg",
          alt: "Modern villa with a stone feature wall, glass balcony, pool and garden in daylight",
        },
        {
          name: "Commercial",
          types: "Retail shop · Showroom · Office · Restaurant",
          p: "₹50 per Sq.Ft.",
          u: "onwards",
          rows: [R("Starting from", "₹50", "per Sq.Ft. / Month"), R("Up to", "₹500", "per Sq.Ft. / Month")],
          img: "/media/commercial-day.jpg",
          alt: "Modern glass and stone commercial building with ground-floor showrooms in daylight",
        },
        {
          name: "Industrial",
          types: "Warehouse · Logistics space",
          p: "₹10 per Sq.Ft.",
          u: "onwards",
          rows: [R("Starting from", "₹10", "per Sq.Ft. / Month"), R("Up to", "₹100", "per Sq.Ft. / Month")],
          img: "/media/vp-industrial-new.jpg",
          alt: "Modern logistics warehouse with loading docks and trucks",
        },
      ];
    return [
      {
        name: "Land & Plot",
        types: "NA plots · Plotting project · Agricultural land",
        p: "₹10 Lakh / Ghunta",
        u: "onwards",
        rows: [R("Starting from", "₹10 Lakh", "/ Ghunta"), R("Up to", "₹2 Crore", "/ Ghunta")],
        img: "/media/vp-plot-land.jpg",
        alt: "Empty premium plot between luxury villas with hills behind",
      },
      {
        name: "Residential",
        types: "Studio · 1 to 6 BHK · Simplex · Duplex · Penthouse",
        p: "₹25 Lakh",
        u: "onwards",
        rows: [R("Starting from", "₹25 Lakh"), R("Up to", "₹100 Crore+")],
        img: "/media/residential-tower.jpg",
        alt: "Premium residential tower with a landscaped entrance and pool at sunset",
      },
      {
        name: "Independent Properties",
        types: "Bungalow · Row house · Villa",
        p: "₹75 Lakh",
        u: "onwards",
        rows: [R("Starting from", "₹75 Lakh"), R("Up to", "₹100 Crore+")],
        img: "/media/villa-pool-day.jpg",
        alt: "Modern villa with a stone feature wall, glass balcony, pool and garden in daylight",
      },
      {
        name: "Commercial",
        types: "Retail shop · Showroom · Office · Restaurant",
        p: "₹50 Lakh",
        u: "onwards",
        rows: [R("Starting from", "₹50 Lakh"), R("Up to", "₹100 Crore+")],
        img: "/media/commercial-day.jpg",
        alt: "Modern glass and stone commercial building with ground-floor showrooms in daylight",
      },
      {
        name: "Industrial",
        types: "Warehouse · Factory · Logistics facilities",
        p: "₹2,000 / Sq.Ft.",
        u: "onwards",
        rows: [R("Starting from", "₹2,000", "/ Sq.Ft."), R("Up to", "₹15,000+", "/ Sq.Ft.")],
        img: "/media/vp-industrial-new.jpg",
        alt: "Modern logistics warehouse with loading docks and trucks",
      },
    ];
  }
  _go(i) {
    clearTimeout(this._pt);
    clearTimeout(this._pt2);
    this.setState({ active: i, prog: false });
    this._pt2 = setTimeout(() => this.setState({ prog: true }), 60);
    this._pt = setTimeout(() => {
      const n = this._cats((this.state && this.state.deal) || "rent").length;
      this._go(((this.state && this.state.active) || 0) + 1 >= n ? 0 : ((this.state && this.state.active) || 0) + 1);
    }, 6500);
  }
  _why() {
    const st = this.state || {};
    const P = [
      ["Expert Guidance", "Professional guidance and informed assistance at every stage of your property journey."],
      ["Market Insights", "In-depth market knowledge, property trends and emerging opportunities."],
      ["Verified Opportunities", "Relevant property options carefully shortlisted to match your requirements."],
      ["Proactive Approach", "Timely updates, relevant suggestions and consistent follow-ups."],
      [
        "Best Deals",
        "Securing favourable deals through market expertise, effective negotiations and a customer-focused approach.",
      ],
      ["Trust & Transparency", "Honest communication, clear processes and transparent dealings."],
      ["Professional Excellence", "High standards of service, accountability and professional conduct."],
      ["Personalised Solutions", "Tailored property solutions aligned with your needs, budget and objectives."],
      ["Value Creation", "Identifying opportunities that deliver meaningful value and long-term potential."],
      [
        "Seamless Execution",
        "Coordinated assistance from initial discussions through documentation and transaction closure.",
      ],
    ];
    const N = P.length + 2;
    this._wN = N;
    const i = Math.max(0, Math.min(N - 1, st.wi || 0));
    const pad = (x) => (x < 10 ? "0" : "") + x;
    const BGS = ["/media/why-handshake.jpg"];
    const bgi = 0;
    const pose = (k) =>
      k === i
        ? ["1", "none", "blur(0px)"]
        : k < i
          ? ["0", "translateY(-46px) scale(.98)", "blur(10px)"]
          : ["0", "translateY(46px) scale(1.02)", "blur(10px)"];
    const steps = [{ intro: true, point: false, values: false }]
      .concat(P.map((x, k) => ({ intro: false, point: true, values: false, t: x[0], d: x[1], n: pad(k + 1) })))
      .concat([{ intro: false, point: false, values: true }]);
    const labels = ["Intro"].concat(P.map((x) => x[0])).concat(["Customer Centric Approach"]);
    return {
      whyRef: (el) => {
        this._whyEl = el;
      },
      whyStageRef: (el) => {
        this._whyStage = el;
      },
      whyBgs: BGS.map((u, k) => ({ img: u, op: k === bgi ? 1 : 0 })),
      whySteps: steps.map((x, k) => {
        const p = pose(k);
        return Object.assign({}, x, { op: p[0], tf: p[1], blur: p[2], dash: k === i ? 0 : 260, dot: k === i ? 1 : 0 });
      }),
      whyTicks: labels.map((l, k) => ({
        label: "Go to " + l,
        n: pad(k),
        w: k === i ? "34px" : "14px",
        c: k === i ? "#C9B79C" : "rgba(255,255,255,0.35)",
        op: k === i ? 1 : 0,
        go: () => this._whyGo(k),
      })),
      whyValues: [
        ["S", "SIMPLE"],
        ["S", "SIGNIFICANT"],
        ["A", "ATTRACTIVE"],
        ["M", "MEANINGFUL"],
        ["E", "EXTRAORDINARY"],
      ].map((v) => ({ l: v[0], w: v[1] })),
      whyNum: pad(i + 1) + " / " + pad(N),
      whyProg: ((i + 1) / N) * 100 + "%",
      whyLabel: labels[i].toUpperCase(),
    };
  }
  _whyCalc() {
    const el = this._whyEl,
      stg = this._whyStage;
    if (!el || !stg) return;
    const r = el.getBoundingClientRect();
    const total = r.height - stg.offsetHeight;
    if (total <= 0) return;
    const p = Math.min(0.9999, Math.max(0, -r.top / total));
    const N = this._wN || 9;
    const i = Math.floor(p * N);
    if (i !== ((this.state && this.state.wi) || 0)) this.setState({ wi: i });
  }
  _whyGo(k) {
    const el = this._whyEl,
      stg = this._whyStage;
    if (!el || !stg) {
      this.setState({ wi: k });
      return;
    }
    const r = el.getBoundingClientRect();
    const total = r.height - stg.offsetHeight;
    const N = this._wN || 9;
    const y = window.scrollY + r.top + total * ((k + 0.5) / N);
    try {
      window.scrollTo({ top: y, behavior: "smooth" });
    } catch (e) {
      window.scrollTo(0, y);
    }
    this.setState({ wi: k });
  }
  _lf() {
    const L = [
      [
        "Plot",
        "/media/lf-plot-township.jpg",
        "Premium plotted township with landscaped roads, towers and hills behind",
      ],
      ["Apartment", "/media/apartment.jpg", "Tall premium residential tower overlooking green city"],
      ["Bungalow", "/media/bungalow-lawn.jpg", "Premium modern bungalow with a landscaped garden and driveway"],
      ["Retail Shop", "/media/retail-wide.jpg", "Elegant boutique storefront with arched window"],
      ["Showroom", "/media/showroom-tower.jpg", "Luxury glass tower with a double-height retail showroom at the base"],
      ["Office", "/media/office.jpg", "Premium office with long desks and glass cabins"],
      [
        "Warehouse",
        "/media/lf-warehouse-solar.jpg",
        "Large logistics park with solar-roof warehouses and trucks at the docks",
      ],
    ];
    this._lfn = L.length;
    const i = ((this.state && this.state.lf) || 0) % L.length;
    return {
      lfY: -1.2 * i + "em",
      lfWords: L.map((x) => ({ t: x[0] })),
      lfCur: L[i][0],
      lfImgs: L.map((x, k) => ({ img: x[1], alt: k === i ? x[2] : "", op: k === i ? 1 : 0, sc: k === i ? 1.06 : 1 })),
      lfChips: L.map((x, k) => ({
        t: x[0],
        sel: k === i ? "true" : "false",
        bg: k === i ? "#1C1C1E" : "transparent",
        fg: k === i ? "#FFFFFF" : "#3F3C3A",
        bd: k === i ? "#1C1C1E" : "#D9D4CF",
        pick: () => {
          this.setState({ lf: k });
          this._lfStart(6000);
        },
      })),
    };
  }
  _lfStart(delay?: number) {
    clearTimeout(this._lfT);
    clearInterval(this._lfT);
    const step = () => {
      const c = (this.state && this.state.lf) || 0;
      this.setState({ lf: (c + 1) % (this._lfn || 6) });
    };
    this._lfT = setTimeout(() => {
      step();
      this._lfT = setInterval(step, 2600);
    }, delay || 2600);
  }
  _gal() {
    const st = this.state || {};
    const G: any[] = [
      [
        "Comprehensive Real Estate Solutions",
        "Invest • Buy • Sell • Rent • Lease",
        "/media/office-couple-family.jpg",
        "Estate Stars consultant shaking hands with a customer couple and their child in a city-view boardroom",
        "Verified, exclusive & premium property opportunities across land, residential, commercial & industrial segments in Pune & Mumbai, tailored to your needs.",
        ["Verified Property Listings", "Exclusive Market Opportunities", "Expert Assistance from Search to Closure"],
      ],
      [
        "Dream Home Assistance",
        "For families",
        "/media/e10.jpg",
        "Family walking towards their new villa",
        "Tell us what you want and we shortlist the homes that truly fit.",
        ["Shortlists that match your budget", "Guided site visits", "Support until you get the keys"],
      ],
      [
        "Plot & Land Acquisition",
        "Land",
        "/media/e02.jpg",
        "Prime plot with land records on a table, villas and towers behind",
        "Find the right plot or land parcel, with title checks done before you commit.",
        ["Title and 7/12 extract checks", "Location and zoning guidance", "Smooth registration"],
      ],
      [
        "Warehouse & Logistics Solutions",
        "Industrial",
        "/media/exp-warehouse-logistics.jpg",
        "Logistics hub with warehouses, container yard and expressway",
        "Warehouses and logistics space near highways and industrial hubs, sized to your operations.",
        ["Built-to-suit and ready warehouses", "Highway and port connectivity", "Lease or outright purchase"],
      ],
      [
        "Brand & Corporate Leasing",
        "For businesses",
        "/media/e05.jpg",
        "Ready-to-move Grade-A office floor in an IT park",
        "Office, shop and commercial space for companies that are setting up or growing.",
        ["Offices, IT parks and retail", "Lease terms that fit your plans", "Quick, hassle-free move-in"],
      ],
      [
        "Investor Portfolio Development",
        "For investors",
        "/media/e06b.jpg",
        "Consultant walking two investors through growth charts in a city-view boardroom",
        "Build and grow a property portfolio with steady, long-term returns.",
        ["Investment-grade property picks", "Rental income and tenant care", "Regular portfolio reviews"],
      ],
      [
        "Project Sales & Mandate Services",
        "For developers",
        "/media/e06.jpg",
        "Sales gallery with an illuminated township model",
        "We market and sell your project as your dedicated sales partner.",
        ["Launch and sales strategy", "Dedicated sales team", "Bookings from verified buyers"],
      ],
      [
        "Property Management Solutions",
        "For owners",
        "/media/property-management.jpg",
        "Property manager walking two owners through a furnished apartment",
        "We look after your property, so you don't have to.",
        ["Tenant search and verification", "Rent collection and upkeep", "Regular inspections"],
      ],
      [
        "Finance – Loans & Fundraising",
        "Finance",
        "/media/e07.jpg",
        "House keys, model home, loan papers and calculator on a desk",
        "Home loans, project finance and funding support through trusted partners.",
        ["Home and property loans", "Project fundraising support", "Help with paperwork and approvals"],
      ],
      [
        "Market Analysis & Feasibility",
        "For projects",
        "/media/exp-market-analysis.jpg",
        "Estate Stars analysts reviewing price trends, a master plan and a tower model",
        "Data-backed studies so developers and landowners know what will sell, and at what price.",
        ["Local demand and price trends", "Project feasibility reports", "Clear advice on what suits your land best"],
      ],
      [
        "TDR & Development Solutions",
        "Transfer of Development Rights",
        "/media/e11b.jpg",
        "Aerial view of a land plot and a luxury tower linked by a glowing TDR certificate",
        "Buy or sell TDR safely, with the right valuation and complete paperwork.",
        ["Fair market valuation", "Verified buyers and sellers", "Complete documentation"],
      ],
      [
        "Legal & Documentation",
        "Legal",
        "/media/e11.jpg",
        "Property agreement being signed with a fountain pen",
        "Clean, correct paperwork for every deal, from start to finish.",
        ["Title and document checks", "Agreements and registration", "Support from legal experts"],
      ],
    ];
    const n = G.length;
    const i = Math.max(0, Math.min(n - 1, st.gi || 0));
    this._gn = n;
    const pad = (x) => (x < 10 ? "0" : "") + x;
    const pose = (d) => {
      if (d === 0) return ["translate3d(0,0,0) rotateY(-9deg) rotateX(2deg)", 1, 5];
      if (d === 1) return ["translate3d(52%,7%,-320px) rotateY(-32deg) scale(.74)", 0.6, 4];
      if (d === 2) return ["translate3d(78%,12%,-560px) rotateY(-40deg) scale(.6)", 0, 3];
      if (d > 2) return ["translate3d(90%,14%,-700px) rotateY(-44deg) scale(.55)", 0, 1];
      return ["translate3d(-78%,-6%,-240px) rotateY(34deg) scale(.82)", 0, 2];
    };
    return {
      galRef: (el) => {
        if (el === this._gel) return;
        if (this._gel && this._onGW) this._gel.removeEventListener("wheel", this._onGW);
        this._gel = el;
        if (!el) return;
        this._onGW = (e) => {
          const cur = (this.state && this.state.gi) || 0;
          const dir = e.deltaY > 0 ? 1 : e.deltaY < 0 ? -1 : 0;
          if (!dir) return;
          const nx = cur + dir;
          if (nx < 0 || nx >= this._gn) return;
          e.preventDefault();
          const now = Date.now();
          if (this._gwT && now - this._gwT < 900) return;
          this._gwT = now;
          this.setState({ gi: nx });
        };
        el.addEventListener("wheel", this._onGW, { passive: false });
      },
      galSlides: G.map((g, k) => {
        const p = pose(k - i);
        return {
          img: g[2],
          alt: g[3],
          tf: p[0],
          op: p[1],
          z: p[2],
          cur: k === i + 1 ? "pointer" : "default",
          pe: k === i || k === i + 1 ? "auto" : "none",
          pick: () => {
            if (k === i + 1) this.setState({ gi: k });
          },
        };
      }),
      galNum: pad(i + 1) + " / " + pad(n),
      galTitle: G[i][0],
      galRoom: G[i][1],
      galFoot: i === 0 ? G[0][1] : "",
      galDesc: G[i][4],
      galPts: G[i][5].map((t) => ({ t: t })),
      galSvcNum: pad(i + 1),
      galProg: ((i + 1) / n) * 100 + "%",
      galPrevOp: i === 0 ? 0.35 : 1,
      galNextOp: i === n - 1 ? 0.35 : 1,
      galPrev: () => {
        if (i > 0) this.setState({ gi: i - 1 });
      },
      galNext: () => {
        if (i < n - 1) this.setState({ gi: i + 1 });
      },
      galCurImg: G[i][2],
      galLb: !!st.lb,
      galOpen: () => this.setState({ lb: true }),
      galClose: () => this.setState({ lb: false }),
    };
  }
  _extra() {
    const st = this.state || {};
    const own = st.own || "rent";
    const ri = st.rev || 0;
    const N = 3;
    const pad = (n) => (n < 10 ? "0" : "") + n;
    const phil = [
      "Expert Guidance",
      "Market Insights",
      "Proactive Work",
      "Trust & Transparency",
      "Professional Handling",
      "Value Creation",
      "Long-Term Relationships",
    ];
    const prin = [
      "Expert Guidance",
      "Market Insights",
      "Proactive Approach",
      "Best Deal",
      "Trust & Transparency",
      "Professional Excellence",
      "Value Creation",
    ];
    const svc = [
      {
        t: "Real Estate Advisory",
        d: "Expert guidance and market insights to help you make informed decisions.",
        icon: "M12 3l9 4-9 4-9-4 9-4zM3 12l9 4 9-4M3 17l9 4 9-4",
      },
      {
        t: "Buy & Sell",
        d: "Residential and commercial property transactions, end to end.",
        icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
      },
      {
        t: "Leasing & Rentals",
        d: "Homes, offices and retail spaces for tenants and corporates.",
        icon: "M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z",
      },
      {
        t: "Land Opportunities",
        d: "Identifying and closing land deals with clear due diligence.",
        icon: "M3 20l6-12 4 7 3-4 5 9zM16 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
      },
      {
        t: "Development Collaborations",
        d: "Joint ventures between landowners and developers.",
        icon: "M8 12l3 3 5-5M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z",
      },
      {
        t: "Investments",
        d: "Value-creating investment options across Pune and Mumbai.",
        icon: "M3 17l6-6 4 4 8-8M15 7h6v6",
      },
    ];
    const vals = [
      ["S", "SIMPLE", "Clear advice and an easy process, without jargon."],
      ["S", "SIGNIFICANT", "Decisions that truly matter to your goals."],
      ["A", "ATTRACTIVE", "Opportunities and deals worth your attention."],
      ["M", "MEANINGFUL", "Relationships built on purpose and trust."],
      ["E", "EXTRAORDINARY", "Going beyond expectations at every step."],
    ];
    const tones = [
      ["#1C1C1E", "#F6F4EF"],
      ["#F6F4EF", "#1C1C1E"],
      ["#7D7068", "#FFFFFF"],
      ["#ECE6DE", "#1C1C1E"],
      ["#2A2622", "#F6F4EF"],
    ];
    return {
      philosophy2: phil.concat(phil),
      principles2: prin.concat(prin),
      services2: svc.map((x, k) => ({ t: x.t, d: x.d, icon: x.icon, num: pad(k + 1), delay: k * 0.07 + "s" })),
      values2: vals.map((v, k) => ({ l: v[0], w: v[1], d: v[2], n: pad(k + 1), bg: tones[k][0], fg: tones[k][1] })),
      ownPill: own === "rent" ? "translateX(0)" : "translateX(100%)",
      ownRentOp: own === "rent" ? 1 : 0,
      ownSellOp: own === "rent" ? 0 : 1,
      ownTabs: [
        ["rent", "Rent it out"],
        ["sell", "Sell it faster"],
      ].map((t) => ({
        label: t[1],
        sel: own === t[0] ? "true" : "false",
        fg: own === t[0] ? "#1C1C1E" : "#FFFFFF",
        pick: () => this.setState({ own: t[0] }),
      })),
      ownTitle:
        own === "rent"
          ? "Rent your property faster, at the right price, with the experts."
          : "Sell your property faster, at the right price, with the experts.",
      ownCardLbl: own === "rent" ? "RENT YOUR PROPERTY" : "SELL YOUR PROPERTY",
      ownDesc: own === "rent" ? "Your property is in safe hands, from the first enquiry to the final key handover." : "Your property is in safe hands, from the first enquiry to the final registration.",
      ownCta: own === "rent" ? "List my property to rent" : "List my property to sell",
      ownSteps: (own === "rent"
        ? ["Listing & Marketing", "Verified Tenants", "Site Visits", "Documentation Work"]
        : ["Listing & Marketing", "Verified Buyers", "Site Visits", "Documentation Work"]
      ).map((t, k) => ({ n: pad(k + 1), t: t })),
      revSlides: [
        [
          "From the first call to registration, the ESTATE STARS team handled everything. They shortlisted only homes that matched our budget, and the paperwork was completely stress-free.",
          "Priya & Rohan Kulkarni",
          "Baner, Pune · Bought a 3 BHK",
        ],
        [
          "I rented out my flat within two weeks with verified tenants and zero service charges. Sahil and his team kept me updated at every step.",
          "Amit Deshpande",
          "Wakad, Pune · Rented out a 2 BHK",
        ],
        [
          "We needed an office space for our growing team. Their market insight helped us negotiate a lease well below what we expected, in a prime location.",
          "Neha Joshi",
          "Kharadi, Pune · Leased an office space",
        ],
      ].map((d, i) => ({
        q: d[0],
        name: d[1],
        meta: d[2],
        op: i === ri ? 1 : 0,
        tf: i === ri ? "none" : i < ri ? "translateX(-40px) scale(.97)" : "translateX(40px) scale(.97)",
        pe: i === ri ? "auto" : "none",
      })),
      revDots: [0, 1, 2].map((i) => ({ bg: i === ri ? "#1C1C1E" : "#D9D2C9", w: i === ri ? "28px" : "10px" })),
      revNum: pad(ri + 1) + " / " + pad(N),
      revPrev: () => this._rev(ri - 1 < 0 ? N - 1 : ri - 1),
      revNext: () => this._rev(ri + 1 >= N ? 0 : ri + 1),
    };
  }
  _rev(i) {
    clearTimeout(this._rt);
    this.setState({ rev: i });
    this._rt = setTimeout(() => {
      const c = (this.state && this.state.rev) || 0;
      this._rev(c + 1 >= 3 ? 0 : c + 1);
    }, 7000);
  }
  _props() {
    const st = this.state || {};
    const deal = st.deal || "rent";
    const list = this._cats(deal);
    const act = Math.min(st.active || 0, list.length - 1);
    const cur = list[act];
    const pad = (n) => (n < 10 ? "0" : "") + n;
    const imgs = [
      "/media/vp-plot-land.jpg",
      "/media/residential-tower.jpg",
      "/media/villa-pool-day.jpg",
      "/media/villa-pool-day.jpg",
      "/media/commercial-day.jpg",
      "/media/commercial-day.jpg",
      "/media/vp-industrial-new.jpg",
    ];
    return {
      pillTf: deal === "rent" ? "translateX(0)" : "translateX(100%)",
      propEyebrow: deal === "rent" ? "Verified properties" : "Properties",
      deals: [
        ["rent", "Rent | Lease"],
        ["buy", "Buy | Invest"],
      ].map((d) => ({
        label: d[1],
        sel: deal === d[0] ? "true" : "false",
        fg: deal === d[0] ? "#1C1C1E" : "#FFFFFF",
        pick: () => {
          if (deal !== d[0]) {
            this.setState({ deal: d[0] });
            this._go(0);
          }
        },
      })),
      dealTag: deal === "rent" ? "Rent · Lease" : "Buy · Invest",
      count: pad(list.length),
      cur: {
        num: pad(act + 1),
        kicker: deal === "rent" ? "RENT · LEASE" : "BUY · INVEST",
        name: cur.name,
        types: cur.types,
        p: cur.p,
        u: cur.u,
      },
      stack: imgs.map((u, k) => ({
        img: u,
        alt: u === cur.img ? cur.alt : "",
        op: u === cur.img ? 1 : 0,
        bgOp: u === cur.img ? 0.9 : 0,
        tf: u === cur.img ? "scale(1)" : "scale(1.09)",
      })),
      progW: st.prog ? "100%" : "0%",
      progT: st.prog ? "width 6.4s linear" : "none",
      cats: list.map((c, k) => ({
        num: pad(k + 1),
        lbl: deal === "rent" ? "Per Month" : "Onwards",
        name: c.name,
        types: c.types,
        p: c.p + (/^\/Sq\.Ft\./.test(c.u || "") ? "/Sq.Ft." : ""),
        sel: k === act,
        fg: k === act ? "#FFFFFF" : "rgba(255,255,255,0.62)",
        fw: k === act ? 500 : 300,
        bg: k === act ? "rgba(255,255,255,0.06)" : "transparent",
        line: k === act ? "scaleX(1)" : "scaleX(0)",
        arrowTf: k === act ? "rotate(45deg)" : "none",
        rows: c.rows || [{ l: "Starting from", p: c.p + (/^\/Sq/.test(c.u || "") ? "" : " ") + c.u }],
        delay: k * 0.08 + "s",
        pick: () => this._go(k),
      })),
    };
  }

  renderVals() {
    return {
      ...this._forms(),
      heroVideoRef: (el) => {
        if (el) {
          el.muted = true;
          el.defaultPlaybackRate = 1;
          el.playbackRate = 1;
          const pl = el.play && el.play();
          if (pl && pl.catch) pl.catch(() => {});
        }
      },
      marqueeRef: (el) => {
        this._mq = el;
      },
      knowOpen: !!(this.state && this.state.know),
      knowLbl: this.state && this.state.know ? "Show less" : "Know more",
      knowTgl: () => this.setState({ know: !(this.state && this.state.know) }),
      ...this._lf(),
      services: [
        {
          t: "Real Estate Advisory",
          d: "Expert guidance and market insights to help you make informed decisions.",
          icon: "M12 3l9 4-9 4-9-4 9-4zM3 12l9 4 9-4M3 17l9 4 9-4",
        },
        {
          t: "Buy & Sell",
          d: "Residential and commercial property transactions, end to end.",
          icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
        },
        {
          t: "Leasing & Rentals",
          d: "Homes, offices and retail spaces for tenants and corporates.",
          icon: "M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z",
        },
        {
          t: "Land Opportunities",
          d: "Identifying and closing land deals with clear due diligence.",
          icon: "M3 20l6-12 4 7 3-4 5 9zM16 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
        },
        {
          t: "Development Collaborations",
          d: "Joint ventures between landowners and developers.",
          icon: "M8 12l3 3 5-5M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z",
        },
        {
          t: "Investments",
          d: "Value-creating investment options across Pune and Mumbai.",
          icon: "M3 17l6-6 4 4 8-8M15 7h6v6",
        },
      ],
      features: [
        {
          t: "Expert Guidance",
          d: "Experienced consultants guide you at every step.",
          icon: "M12 3a6 6 0 0 0-3 11.2V17h6v-2.8A6 6 0 0 0 12 3zM9 21h6",
        },
        {
          t: "Market Insights",
          d: "Clear, current knowledge of Pune & Mumbai markets.",
          icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
        },
        {
          t: "Trust & Transparency",
          d: "Honest advice and clear communication, always.",
          icon: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4",
        },
        {
          t: "Best Deals",
          d: "Strong negotiation to get you the best value.",
          icon: "M20 12l-8 8-9-9V3h8zM7.5 7.5h.01",
        },
      ],
      partners: [
        "[Developer logo]",
        "[Developer logo]",
        "[Developer logo]",
        "[Corporate logo]",
        "[Corporate logo]",
        "[Corporate logo]",
      ],
      ...this._props(),
      ...this._extra(),
      ...this._gal(),
      ...this._why(),
      enqInt: ["Buying", "Selling", "Renting / Leasing", "Investment"].map((l) => {
        const on = ((this.state && this.state.ei) || "Buying") === l;
        return {
          l: l,
          sel: on ? "true" : "false",
          bg: on ? "#F3E6CC" : "transparent",
          fg: on ? "#1C1C1E" : "rgba(255,255,255,0.85)",
          bd: on ? "#F3E6CC" : "rgba(255,255,255,0.22)",
          pick: () => this.setState({ ei: l }),
        };
      }),
      enqCity: ["Pune", "Mumbai"].map((l) => {
        const on = ((this.state && this.state.ec) || "Pune") === l;
        return {
          l: l,
          sel: on ? "true" : "false",
          bg: on ? "#F3E6CC" : "transparent",
          fg: on ? "#1C1C1E" : "rgba(255,255,255,0.85)",
          bd: on ? "#F3E6CC" : "rgba(255,255,255,0.22)",
          pick: () => this.setState({ ec: l }),
        };
      }),
      gallery: [
        {
          c: 2,
          r: 2,
          label: "Living room",
          img: "/media/i-double-height.jpg",
          alt: "Double-height living and dining room with city view",
        },
        { c: 1, r: 1, label: "Lounge", img: "/media/i-lounge-city.jpg", alt: "Lounge with floor-to-ceiling windows" },
        {
          c: 1,
          r: 1,
          label: "Kitchen",
          img: "/media/i-kitchen-marble.jpg",
          alt: "Marble island kitchen with wine display",
        },
        {
          c: 2,
          r: 1,
          label: "Bedroom",
          img: "/media/i-bedroom-view.jpg",
          alt: "Bedroom with full-height glass and skyline view",
        },
        { c: 1, r: 2, label: "Master bedroom", img: "/media/i-bedroom-warm.jpg", alt: "Warm-toned master bedroom" },
        {
          c: 2,
          r: 1,
          label: "Living room",
          img: "/media/i-living-wood.jpg",
          alt: "Wood-panelled living room overlooking towers",
        },
        {
          c: 1,
          r: 2,
          label: "Penthouse",
          img: "/media/i-curve-living.jpg",
          alt: "Curved double-height penthouse living area",
        },
        {
          c: 2,
          r: 1,
          label: "Clubhouse lounge",
          img: "/media/i-chandelier.jpg",
          alt: "Lounge with crystal chandelier and blue seating",
        },
      ],
      principles: [
        "Expert Guidance",
        "Market Insights",
        "Proactive Approach",
        "Best Deal",
        "Trust & Transparency",
        "Professional Excellence",
        "Value Creation",
      ],
      values: [
        { l: "S", w: "SIMPLE" },
        { l: "S", w: "SIGNIFICANT" },
        { l: "A", w: "ATTRACTIVE" },
        { l: "M", w: "MEANINGFUL" },
        { l: "E", w: "EXTRAORDINARY" },
      ],
      reviews: [1, 2, 3],
      philosophy: [
        "Expert Guidance",
        "Market Insights",
        "Proactive Work",
        "Trust & Transparency",
        "Professional Handling",
        "Value Creation",
        "Long-Term Relationships",
      ],
    };
  }

  // ---- Forms: enquiry + list-your-property, saved to Supabase ----
  async _submit(e, kind) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const st = this.state || {};
    const row: any = {
      source: kind === "enq" ? "enquiry" : st.own === "sell" ? "owner_sell" : "owner_rent",
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      interest: kind === "enq" ? st.ei || "Buying" : null,
      city: kind === "enq" ? st.ec || "Pune" : null,
      page_url: typeof window !== "undefined" ? window.location.href : null,
    };
    this.setState({ [kind + "Busy"]: true, [kind + "Msg"]: "", [kind + "Err"]: false });
    const res = await saveEnquiry(row);
    if (res.ok) {
      form.reset();
      this.setState({
        [kind + "Busy"]: false,
        [kind + "Msg"]: "Thank you! Our expert will call you shortly.",
        [kind + "Err"]: false,
      });
    } else this.setState({ [kind + "Busy"]: false, [kind + "Msg"]: res.error, [kind + "Err"]: true });
  }
  _forms() {
    const st = this.state || {};
    const own = st.own || "rent";
    return {
      enqSubmit: (e) => this._submit(e, "enq"),
      enqBusy: !!st.enqBusy,
      enqBtn: st.enqBusy ? "Sending…" : "Send Enquiry",
      enqMsg: st.enqMsg || "",
      enqMsgC: st.enqErr ? "#F2B8B5" : "#C9B79C",
      ownSubmit: (e) => this._submit(e, "own"),
      ownBusy: !!st.ownBusy,
      ownBtn: st.ownBusy ? "Sending…" : own === "rent" ? "List my property to rent" : "List my property to sell",
      ownMsg: st.ownMsg || "",
      ownMsgC: st.ownErr ? "#F2B8B5" : "#C9B79C",
    };
  }

  render() {
    const v: ViewModel = this.renderVals();
    return (
      <div
        style={{
          fontFamily: "Montserrat, system-ui, sans-serif",
          color: "#0E1A2B",
          background: "#F6F4EF",
          width: "100%",
        }}
      >
        <Hero v={v} />
        <LookingFor v={v} />
        <Properties v={v} />
        <Developers v={v} />
        <AboutUs v={v} />
        <Marquee v={v} />
        <RentOrBuy v={v} />
        <Expertise v={v} />
        <Brands v={v} />
        <Owners v={v} />
        <WhyChooseUs v={v} />
        <Reviews v={v} />
        <Contact v={v} />
        <Footer v={v} />
        <WhatsappFloat v={v} />
      </div>
    );
  }
}
