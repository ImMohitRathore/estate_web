"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import type { Enquiry } from "@/lib/enquiries";
import styles from "./admin.module.css";

const SOURCE_LABEL: Record<string, string> = {
  enquiry: "Enquiry form",
  owner_rent: "Owner · Rent out",
  owner_sell: "Owner · Sell",
};
const STATUSES = ["new", "contacted", "closed"] as const;

function csv(rows: Enquiry[]) {
  const cols = ["created_at", "source", "name", "phone", "interest", "city", "message", "status"] as const;
  const esc = (x: unknown) => `"${String(x ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data } = await supabase.from("enquiries").select("*").order("created_at", { ascending: false }).limit(2000);
    setRows((data as Enquiry[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (session) load();
  }, [session, load]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (filter === "all" || r.source === filter || r.status === filter) &&
        (!s || [r.name, r.phone, r.message, r.city, r.interest].join(" ").toLowerCase().includes(s)),
    );
  }, [rows, filter, q]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError("Wrong email or password.");
  }

  async function setStatus(id: number, status: Enquiry["status"]) {
    if (!supabase) return;
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    await supabase.from("enquiries").update({ status }).eq("id", id);
  }

  function download() {
    const blob = new Blob([csv(shown)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `estate-stars-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  if (!ready) return <main className={styles.page} />;

  if (!supabase) {
    return (
      <main className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.h1}>Admin not connected</h1>
          <p className={styles.muted}>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see README).</p>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className={styles.page}>
        <form className={styles.card} onSubmit={login}>
          <img src="/media/logo-full-tag-white.png" alt="ESTATE STARS" className={styles.logo} />
          <h1 className={styles.h1}>Enquiries admin</h1>
          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {loginError && <p className={styles.error}>{loginError}</p>}
          <button className={styles.btn} type="submit">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  const counts = {
    all: rows.length,
    new: rows.filter((r) => r.status === "new").length,
  };

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.top}>
          <div>
            <h1 className={styles.h1}>Enquiries</h1>
            <p className={styles.muted}>
              {counts.all} total · {counts.new} new
            </p>
          </div>
          <div className={styles.actions}>
            <button className={styles.ghost} onClick={load} disabled={loading}>
              {loading ? "Loading…" : "Refresh"}
            </button>
            <button className={styles.ghost} onClick={download}>
              Download CSV
            </button>
            <button className={styles.ghost} onClick={() => supabase!.auth.signOut()}>
              Sign out
            </button>
          </div>
        </header>

        <div className={styles.filters}>
          {["all", "enquiry", "owner_rent", "owner_sell", "new", "contacted", "closed"].map((f) => (
            <button key={f} className={f === filter ? styles.chipOn : styles.chip} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : SOURCE_LABEL[f] || f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
          <input
            className={styles.search}
            placeholder="Search name, phone, message…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Interest</th>
                <th>City</th>
                <th>Requirement</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td>{new Date(r.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                  <td>{SOURCE_LABEL[r.source] || r.source}</td>
                  <td>{r.name}</td>
                  <td>
                    <a href={`tel:${r.phone.replace(/\s/g, "")}`}>{r.phone}</a>
                  </td>
                  <td>{r.interest || "–"}</td>
                  <td>{r.city || "–"}</td>
                  <td className={styles.msg}>{r.message || "–"}</td>
                  <td>
                    <select
                      className={styles.select}
                      value={r.status}
                      onChange={(e) => setStatus(r.id, e.target.value as Enquiry["status"])}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {!shown.length && (
                <tr>
                  <td colSpan={8} className={styles.empty}>
                    {loading ? "Loading…" : "No enquiries yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
