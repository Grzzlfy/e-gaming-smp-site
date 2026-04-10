import React, { useMemo, useState } from "react";
import { Disc3, Globe2, KeyRound, MessageCircle, ShieldCheck, Sparkles, Star, Sword, Users } from "lucide-react";

const DISCORD_URL = "https://discord.gg/yourdiscord";
const PAYPAL_URL = "https://paypal.me/yourlink";
const GCASH_URL = "https://gcash.com/yourlink";

const KEY_PRICE = 49;
const RANKS = [
  {
    name: "VIP",
    price: 149,
    accent: "from-sky-300 to-cyan-400",
    border: "border-sky-300/40",
    glow: "shadow-sky-400/20",
    perks: ["Blue-themed tag", "Cosmetic perks", "Early access to events"],
  },
  {
    name: "VIP+",
    price: 249,
    accent: "from-blue-500 to-indigo-500",
    border: "border-blue-400/40",
    glow: "shadow-blue-500/20",
    perks: ["Stronger perks", "Extra cosmetics", "Priority support"],
  },
  {
    name: "EVIP",
    price: 399,
    accent: "from-violet-500 to-fuchsia-500",
    border: "border-violet-400/40",
    glow: "shadow-violet-500/20",
    perks: ["Premium cosmetics", "Highest rank flex", "Best value bundle"],
  },
];

const colorDot = (cls) => (
  <span className={`inline-block h-2.5 w-2.5 rounded-full ${cls}`} />
);

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-violet-300">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function QuantitySelector({ value, onChange, min = 1, max = 64 }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <button
        className="px-4 py-2 text-white/90 transition hover:bg-white/10"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <div className="min-w-12 px-4 py-2 text-center text-sm font-semibold text-white">{value}</div>
      <button
        className="px-4 py-2 text-white/90 transition hover:bg-white/10"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

function ShopCard({ title, subtitle, price, icon, theme, children, onPayPal, onGCash }) {
  return (
    <div className={`group rounded-3xl border ${theme.border} bg-white/5 p-6 shadow-2xl ${theme.glow} backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/7`}>
      <div className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br ${theme.accent} p-3 text-slate-950 shadow-lg`}>
        {icon}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-right">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Price</div>
          <div className="text-lg font-bold text-white">₱{price}</div>
        </div>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={onPayPal}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl bg-white px-4 py-3 text-center font-semibold text-slate-950 transition hover:scale-[1.01]"
        >
          Buy with PayPal
        </a>
        <a
          href={onGCash}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 bg-violet-500/20 px-4 py-3 text-center font-semibold text-white transition hover:bg-violet-500/30"
        >
          Buy with GCash
        </a>
      </div>
    </div>
  );
}

export default function EGamingSMPWebsite() {
  const [keyQty, setKeyQty] = useState(1);
  const [selectedRank, setSelectedRank] = useState("VIP");
  const [rankQty, setRankQty] = useState(1);

  const keyTotal = useMemo(() => keyQty * KEY_PRICE, [keyQty]);
  const selectedRankData = RANKS.find((r) => r.name === selectedRank) ?? RANKS[0];
  const rankTotal = useMemo(() => rankQty * selectedRankData.price, [rankQty, selectedRankData]);

  return (
    <div className="min-h-screen bg-[#090611] text-white selection:bg-violet-500/40 selection:text-white">
      <style>{`
        body { background: #090611; }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#090611]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-sky-400 p-2 shadow-lg shadow-violet-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.25em] text-violet-300">E-GAMING SMP</div>
              <div className="text-xs text-slate-400">2026 Network Store</div>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#shop" className="transition hover:text-white">Shop</a>
            <a href="#vision" className="transition hover:text-white">Vision</a>
            <a href="#mission" className="transition hover:text-white">Mission</a>
            <a href="#connect" className="transition hover:text-white">Connect</a>
          </nav>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
          >
            <MessageCircle className="h-4 w-4" /> Discord
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.28),transparent_30%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_bottom,rgba(99,102,241,0.14),transparent_40%)]" />
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
                <Star className="h-4 w-4 text-sky-300" />
                Light purple • dark purple • light blue
              </div>
              <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                The <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">E-Gaming SMP</span> store,
                built to feel elite.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                A clean DonutSMP / Lifesteal-inspired landing page for your Minecraft server. Show off your ranks, keys, Discord, and server details with a premium 2026 look.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#shop" className="rounded-2xl bg-gradient-to-r from-violet-500 to-sky-400 px-6 py-3 text-center font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:scale-[1.01]">
                  Buy Keys & Ranks
                </a>
                <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10">
                  Join Discord
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ["Server IP", "play.egamingsmp.net", Globe2],
                  ["Port", "25565", ShieldCheck],
                  ["Support", "Discord tickets", MessageCircle],
                ].map(([label, value, Icon]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                    <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                      <Icon className="h-4 w-4 text-sky-300" /> {label}
                    </div>
                    <div className="text-lg font-bold text-white">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-violet-500/10 backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm uppercase tracking-[0.3em] text-slate-400">Server status</div>
                    <div className="mt-1 text-2xl font-bold text-white">Online & growing</div>
                  </div>
                  <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">Live</div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Version</div>
                    <div className="mt-1 font-semibold text-white">1.20+ Friendly</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Style</div>
                    <div className="mt-1 font-semibold text-white">Purple / Blue Luxury</div>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl bg-gradient-to-br from-violet-500/20 via-purple-500/10 to-sky-500/20 p-5">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-sky-300" />
                    <div>
                      <div className="text-sm text-slate-300">Community-first gameplay</div>
                      <div className="font-semibold text-white">Economy, PvP, events, and grind rewards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="vision" className="px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Vision"
            title="A server that feels premium, active, and worth coming back to."
            description="We want E-Gaming SMP to be the place where players enjoy a polished survival experience, fair progression, and a strong community identity."
          />
        </section>

        <section id="mission" className="px-4 pb-20 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Mission"
            title="Make every session feel rewarding."
            description="Our mission is to keep gameplay fun, cosmetic upgrades meaningful, and purchases simple, secure, and easy to understand for every player."
          />
        </section>

        <section id="shop" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Shop"
              title="Buy keys and ranks"
              description="Multiple quantities are supported. Use the buttons below to send players to PayPal or GCash for checkout."
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <ShopCard
                title="Mythril Keys"
                subtitle="Light blue themed crate keys"
                price={KEY_PRICE}
                icon={<KeyRound className="h-6 w-6 text-white" />}
                theme={{ border: "border-sky-300/40", accent: "from-sky-300 to-cyan-300", glow: "shadow-sky-500/20" }}
                onPayPal={PAYPAL_URL}
                onGCash={GCASH_URL}
              >
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                    <span>Quantity</span>
                    <span>Total: ₱{keyTotal}</span>
                  </div>
                  <QuantitySelector value={keyQty} onChange={setKeyQty} />
                </div>
                <div className="grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  <div className="rounded-2xl bg-black/20 px-4 py-3">Light blue crate rewards</div>
                  <div className="rounded-2xl bg-black/20 px-4 py-3">Great for events and drops</div>
                </div>
              </ShopCard>

              <ShopCard
                title={`${selectedRankData.name} Rank`}
                subtitle="Choose the rank and buy multiple copies if needed"
                price={selectedRankData.price}
                icon={<Sword className="h-6 w-6 text-white" />}
                theme={{ border: selectedRankData.border, accent: selectedRankData.accent, glow: selectedRankData.glow }}
                onPayPal={PAYPAL_URL}
                onGCash={GCASH_URL}
              >
                <div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {RANKS.map((rank) => (
                      <button
                        key={rank.name}
                        onClick={() => setSelectedRank(rank.name)}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          selectedRank === rank.name
                            ? "border-white/20 bg-white text-slate-950"
                            : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                        }`}
                      >
                        {rank.name}
                      </button>
                    ))}
                  </div>
                  <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                    <span>Quantity</span>
                    <span>Total: ₱{rankTotal}</span>
                  </div>
                  <QuantitySelector value={rankQty} onChange={setRankQty} />
                </div>
                <div className="grid gap-2 text-sm text-slate-200">
                  {selectedRankData.perks.map((perk) => (
                    <div key={perk} className="rounded-2xl bg-black/20 px-4 py-3">
                      {perk}
                    </div>
                  ))}
                </div>
              </ShopCard>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                { label: "VIP", price: "₱149", dot: "bg-sky-300" },
                { label: "VIP+", price: "₱249", dot: "bg-blue-500" },
                { label: "EVIP", price: "₱399", dot: "bg-violet-400" },
              ].map((rank) => (
                <div key={rank.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-lg font-bold text-white">
                      {colorDot(rank.dot)} {rank.label}
                    </div>
                    <div className="font-semibold text-slate-300">{rank.price}</div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {rank.label === "VIP"
                      ? "Light blue themed starter rank with clean perks."
                      : rank.label === "VIP+"
                      ? "Dark blue upgrade with stronger rewards."
                      : "Purple premium rank for players who want the top tier look."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="connect" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/15 via-black/20 to-sky-500/15 p-8 shadow-2xl shadow-violet-500/10 backdrop-blur-xl sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-300">Connect</p>
                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Join the Discord for updates, support, and events.</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                  Replace the links and prices with your real ones, then this page is ready to use as a premium store front for E-Gaming SMP.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="rounded-2xl bg-white px-6 py-3 text-center font-semibold text-slate-950 transition hover:scale-[1.01]">
                  Open Discord
                </a>
                <a href="minecraft://?addServer=E-Gaming%20SMP|play.egamingsmp.net:25565" className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10">
                  Add Server
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          © 2026 E-Gaming SMP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
