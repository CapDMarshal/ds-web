"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Papa from "papaparse";

type Tier = "green" | "yellow" | "red";
type SortKey = "points" | "presence" | "permission" | "absence";
type SortState = { key: SortKey | null; dir: "asc" | "desc" };

type Row = {
  rank: number;
  name: string;
  points: number;
  presence: number;
  permission: number;
  absence: number;
  tier?: Tier; // optional; computed from points if missing
};

// Helper to add thousands separators
const fmt = (n: number) => n.toLocaleString("en-US");

// Data will be loaded from CSV in public/data

function tierFromPoints(points: number): Tier {
  if (points > 5000) return "green";
  if (points > 0) return "yellow";
  return "red";
}

const tierStyles: Record<Tier, string> = {
  // Green zone (high points) — deeper green tint, higher opacity to survive light card gradient
  green: "bg-[rgba(27,73,48,0.65)]",
  // Yellow zone (mid points)
  yellow: "bg-[rgba(211,155,0,0.45)]",
  // Red zone (low points)
  red: "bg-[rgba(196,62,10,0.45)]",
};

// Special style for top 3 ranks (always blue band)
const top3Style = "bg-[rgba(0,28,66,0.65)]";

export default function LeaderboardPage() {
  const [filter, setFilter] = useState<"all" | Tier>("all");
  const [dataRows, setDataRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortState>({ key: null, dir: "desc" });

  const toggleSort = (key: SortKey) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "desc" ? "asc" : "desc" }
        : { key, dir: "desc" }
    );
  };

  useEffect(() => {
    const csvUrl = "/data/data_sorcerers_points - Sheet2.csv";
    setLoading(true);
    setError(null);

    const toNumber = (v: any): number => {
      if (v === undefined || v === null) return 0;
      const num = typeof v === "number" ? v : parseFloat(String(v).replace(/[,\s]/g, ""));
      return Number.isFinite(num) ? num : 0;
    };

    const getField = (obj: Record<string, any>, target: string) => {
      const key = Object.keys(obj).find(
        (k) => k.trim().toLowerCase() === target.trim().toLowerCase()
      );
      return key ? obj[key] : undefined;
    };

    fetch(csvUrl, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to fetch CSV (${res.status})`);
        const textRaw = await res.text();
        // Preprocess: drop leading delimiter-only rows, start from the real header containing "Full Name"
        const lines = textRaw.split(/\r?\n/);
        const headerIdx = lines.findIndex((l) => /full\s*name/i.test(l));
        const text = headerIdx > -1 ? lines.slice(headerIdx).join("\n") : textRaw;
        const parsed = Papa.parse<Record<string, any>>(text, {
          header: true,
          skipEmptyLines: 'greedy',
          transformHeader: (h: string) =>
            h
              .replace(/^\uFEFF/, '') // strip BOM
              .replace(/[\u00A0\u2000-\u200B]/g, ' ') // normalize non-breaking/zero-width spaces
              .replace(/\s+/g, ' ') // collapse whitespace
              .trim(),
        });
        const raw: Record<string, any>[] = parsed.data || [];
        // Debug: log headers and sample
        // eslint-disable-next-line no-console
        console.log('[Leaderboard] CSV rows (raw):', raw.length, raw[0] ? Object.keys(raw[0]) : undefined);

    let rows: Row[] = raw.map((d: Record<string, any>) => {
      const name = String(getField(d, "Full Name") ?? "").trim();
      const points = toNumber(getField(d, "Total Poin") ?? getField(d, "Total Point") ?? getField(d, "points") ?? getField(d, "point"));
      // Always compute rank from points later (ignore any CSV-provided rank/position)
      const rank = 0;
      const presence = 0;
      const permission = 0;
      const absence = 0;
      const item: Row = { rank, name, points, presence, permission, absence };
            return item;
          })
          .filter((r: Row) => r.name.length > 0);

        // Always compute rank from total points (highest points = rank 1)
        rows = rows
          .sort((a: Row, b: Row) => (b.points - a.points) || a.name.localeCompare(b.name))
          .map((r: Row, idx: number) => ({ ...r, rank: idx + 1 }));

        // eslint-disable-next-line no-console
        console.log('[Leaderboard] mapped rows:', rows.length, rows.slice(0, 3));
        if (rows.length === 0) {
          // eslint-disable-next-line no-console
          console.warn('[Leaderboard] Parsed 0 rows. Check that header line contains "Position, Full Name, Total Poin" and that leading comma-only rows are trimmed.');
        }
        setDataRows(rows);
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.error(err);
        setError(err?.message || "Gagal memuat data leaderboard");
      })
      .finally(() => setLoading(false));
  }, []);

  const rows = useMemo(() => {
    return dataRows
      .map((r) => ({ ...r, tier: r.tier ?? tierFromPoints(r.points) }))
      .filter((r) => (filter === "all" ? true : r.tier === filter));
  }, [filter, dataRows]);

  const sortedRows = useMemo(() => {
    if (!sort.key) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = a[sort.key!];
      const bv = b[sort.key!];
      const diff = av - bv; // numeric fields only
      if (Number.isFinite(diff) && diff !== 0) return sort.dir === "asc" ? diff : -diff;
      // stable-ish fallback: by name, then by original rank
      const nameCmp = a.name.localeCompare(b.name);
      if (nameCmp !== 0) return nameCmp;
      return a.rank - b.rank;
    });
    return copy;
  }, [rows, sort]);

  // Animation variants
  const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const fadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.1, ease: easeCurve } },
  };
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: easeCurve, delay } },
  });
  const containerStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={fadeIn}
      className="min-h-screen w-full text-white pt-28 md:pt-46 pb-10"
      style={{
        backgroundColor: '#00070F',
        backgroundImage: "url('/event-bg.png')",
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div className="mb-25" variants={fadeUp(0.05)}>
          <motion.h1
            variants={fadeUp(0.05)}
            className="text-3xl md:text-6xl font-bold heading-malking text-[#ffffff] text-center text-shadow-glow-white"
          >
            LEADERBOARD
          </motion.h1>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="grid md:flex items-center grid-cols-2 gap-2 md:gap-3 mb-4"
          variants={containerStagger}
          initial="hidden"
          animate="show"
        >
          {[
            { key: "all", label: "All Users", activeBg: "bg-white/15", activeText: "text-white", border: "border-white/20" },
            { key: "green", label: "Green Zone", activeBg: "bg-[#1C6900]/80", activeText: "text-white", border: "border-[#1C6900]/80", text: "text-[#1C6900]" },
            { key: "yellow", label: "Yellow Zone", activeBg: "bg-[#FFC300]/80", activeText: "text-white", border: "border-[#FFC300]/80", text: "text-[#FFC300]" },
            { key: "red", label: "Red Zone", activeBg: "bg-[#FF0000]/80", activeText: "text-white", border: "border-[#FF0000]/80", text: "text-[#FF0000]" },
          ].map((opt) => (
            <motion.button
              variants={fadeUp(0)}
              key={opt.key}
              onClick={() => setFilter(opt.key as any)}
              className={
                "h-9 px-4  rounded-full md:text-sm text-[12px] font-semibold border border-{opt.border} backdrop-blur-sm transition-colors " +
                (filter === opt.key
                  ? `${opt.activeBg} ${opt.activeText} border-transparent`
                  : `bg-white/5 hover:bg-white/10 ${opt.text} ${opt.border}`)
              }
            >
              {opt.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Status */}
        {loading && (
          <div className="text-white/80 mb-4">Memuat data leaderboard…</div>
        )}
        {error && (
          <div className="text-red-400 mb-4">{error}</div>
        )}
        {!loading && !error && rows.length === 0 && (
          <div className="text-white/70 mb-4">Tidak ada data leaderboard ditemukan.</div>
        )}

        {/* Table Card (Figma: gradient, 1px white border, blur 20) */}
        <motion.div className="overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-r from-[#ffff]/15 to-[#ffff]/10 backdrop-blur-[10px] shadow-xl" variants={fadeUp(0.1)}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm md:text-lg">
              <thead className="heading-malking">
                <tr className="text-left text-white/80">
                  <th className="px-6 md:px-8 py-4 md:py-8 font-medium w-16">Rank</th>
                  <th className="px-6 md:px-8 py-4 md:py-8 font-medium">Name</th>
                  <th
                    className="px-6 md:px-8 py-4 md:py-8 font-medium text-center cursor-pointer select-none"
                    onClick={() => toggleSort("points")}
                    aria-sort={sort.key === "points" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    title="Sort by Points"
                  >
                    <span className="inline-flex items-center gap-1 justify-center">
                      Points
                      <span className="text-[10px] opacity-70">
                        {sort.key === "points" ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    </span>
                  </th>
                  <th
                    className="px-6 md:px-8 py-4 md:py-8 font-medium text-center cursor-pointer select-none"
                    onClick={() => toggleSort("presence")}
                    aria-sort={sort.key === "presence" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    title="Sort by Presence"
                  >
                    <span className="inline-flex items-center gap-1 justify-center">
                      Presence
                      <span className="text-[10px] opacity-70">
                        {sort.key === "presence" ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    </span>
                  </th>
                  <th
                    className="px-6 md:px-8 py-4 md:py-8 font-medium text-center cursor-pointer select-none"
                    onClick={() => toggleSort("permission")}
                    aria-sort={sort.key === "permission" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    title="Sort by Permission"
                  >
                    <span className="inline-flex items-center gap-1 justify-center">
                      Permission
                      <span className="text-[10px] opacity-70">
                        {sort.key === "permission" ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    </span>
                  </th>
                  <th
                    className="px-6 md:px-8 py-4 md:py-8 font-medium text-center cursor-pointer select-none"
                    onClick={() => toggleSort("absence")}
                    aria-sort={sort.key === "absence" ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    title="Sort by Absence"
                  >
                    <span className="inline-flex items-center gap-1 justify-center">
                      Absence
                      <span className="text-[10px] opacity-70">
                        {sort.key === "absence" ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}
                      </span>
                    </span>
                  </th>
                </tr>
              </thead>
              <motion.tbody variants={containerStagger} initial="hidden" animate="show">
                {sortedRows.map((r, idx) => (
                  <motion.tr
                    variants={fadeUp(Math.min(idx * 0.015, 0.25))}
                    key={r.rank}
                    className={
                      "border-t border-white/25 " +
                      (r.rank <= 3 ? top3Style : tierStyles[r.tier ?? tierFromPoints(r.points)])
                    }
                  >
                    <td className="relative px-4 md:px-8 py-3 font-semibold tabular-nums text-white/90 overflow-visible text-center">
                      <div className="relative flex items-center gap-2 overflow-visible text-center justify-center">
                        {r.rank <= 3 ? (
                          <>
                            <span className="inline-block w-6 md:w-8" aria-hidden />
                            <img
                              src={`/no${r.rank}.svg`}
                              alt={`No ${r.rank}`}
                              className="pointer-events-none select-none absolute left-0 md:left-0 top-1/2 -translate-y-1/2 w-[78px] h-[98px] scale-1.1 md:scale-[1.5]"
                            />
                            <span className="sr-only">{r.rank}</span>
                          </>
                        ) : (
                          <span>{r.rank}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-6 text-white/95">
                      <Link
                        href={{
                          pathname: "/detail-profile",
                          query: { name: r.name, points: r.points, rank: r.rank },
                        }}
                        className="hover:underline focus:underline underline-offset-4 decoration-white/60"
                      >
                        {r.name}
                      </Link>
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-6 text-center tabular-nums">{fmt(r.points)}</td>
                    <td className="px-4 md:px-6 py-3 md:py-6 text-center tabular-nums">{r.presence}</td>
                    <td className="px-4 md:px-6 py-3 md:py-6 text-center tabular-nums">{r.permission}</td>
                    <td className="px-4 md:px-6 py-3 md:py-6 text-center tabular-nums">{r.absence}</td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}


