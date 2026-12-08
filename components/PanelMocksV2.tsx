/**
 * Mockups do Trade+ Gestão no visual atual do painel (dez/2026):
 * sidebar grafite com grupos, logo horizontal GESTÃO, item ativo laranja sólido,
 * Régua de validade no Painel e cartão "Comece por aqui" + faixa do teste grátis.
 * Dados 100% fictícios — nunca dados de cliente.
 */
import type { ReactNode } from "react";

const ORANGE = "#EA580C";
const SIDEBAR = "#111827";
const CONTENT = "#F6F5F3";
const SURFACE = "#FFFFFF";
const LINE = "#EBE8E4";
const TEXT = "#111827";
const MUTED = "#6B7280";

const RED = "#DC2626";
const AMBER = "#D97706";
const BLUE = "#2563EB";
const GREEN = "#16A34A";

type NavKey = "painel" | "lancamentos" | "rotas" | "visitas" | "lojas" | "produtos";

function Sidebar({ active }: { active: NavKey }) {
  const groups: { title: string; items: { key?: NavKey; label: string }[] }[] = [
    { title: "Principal", items: [{ key: "painel", label: "Painel" }, { key: "lancamentos", label: "Lançamentos" }, { label: "Desempenho" }, { label: "Relatórios" }] },
    { title: "Campo", items: [{ label: "Ao vivo" }, { key: "rotas", label: "Rotas" }, { key: "visitas", label: "Visitas" }] },
    { title: "Cadastro", items: [{ key: "produtos", label: "Produtos" }, { key: "lojas", label: "Lojas" }, { label: "Usuários" }] },
  ];
  return (
    <aside className="hidden w-[9.375rem] shrink-0 flex-col px-2.5 py-3 sm:flex" style={{ backgroundColor: SIDEBAR }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/trade-plus-logo-horizontal-negativo.svg" alt="" className="ml-1 h-6 w-auto self-start" />
      <p className="ml-[2.125rem] -mt-0.5 text-[0.4375rem] font-semibold uppercase tracking-[0.18em] text-slate-400">Gestão</p>
      <nav className="mt-3 flex flex-col">
        {groups.map((g) => (
          <div key={g.title} className="mt-2">
            <p className="px-2 pb-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-slate-500">{g.title}</p>
            {g.items.map((it) => {
              const on = it.key === active;
              return (
                <div
                  key={it.label}
                  className="rounded-md px-2 py-[0.3125rem] text-[0.6562rem] font-medium"
                  style={{ backgroundColor: on ? ORANGE : "transparent", color: on ? "#fff" : "rgba(248,250,252,0.62)" }}
                >
                  {it.label}
                </div>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function Topbar({ trialDays }: { trialDays?: number }) {
  return (
    <>
      {trialDays !== undefined && (
        <div className="flex items-center justify-between gap-2 px-4 py-1.5 text-[0.625rem]" style={{ backgroundColor: "#FFF7ED", color: "#C2410C" }}>
          <span>
            <b className="font-semibold">Seu teste grátis termina em {trialDays} dias.</b> Assine para continuar usando o Trade+ sem interrupção.
          </span>
          <span className="shrink-0 rounded-md px-2 py-0.5 font-semibold text-white" style={{ backgroundColor: ORANGE }}>
            Assinar agora
          </span>
        </div>
      )}
      <div className="flex items-center justify-end gap-3 border-b px-4 py-2" style={{ borderColor: LINE, backgroundColor: SURFACE }}>
        <span className="rounded-md border px-2 py-0.5 text-[0.5625rem] text-slate-400" style={{ borderColor: LINE }}>
          Buscar
        </span>
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-[0.5rem] font-semibold text-white" style={{ backgroundColor: ORANGE }}>
            CL
          </span>
          <span className="text-[0.625rem] font-medium" style={{ color: TEXT }}>
            Camila Lima
          </span>
        </div>
      </div>
    </>
  );
}

function Shell({ active, trialDays, children, className = "", height = 380 }: { active: NavKey; trialDays?: number; children: ReactNode; className?: string; height?: number }) {
  return (
    <div
      className={`flex overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] ${className}`}
      style={{ backgroundColor: CONTENT, height: `${height / 16}rem` }}
      aria-hidden
    >
      <Sidebar active={active} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar trialDays={trialDays} />
        <div className="min-w-0 flex-1 overflow-hidden px-4 py-3">{children}</div>
      </div>
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[0.875rem] border p-3 ${className}`} style={{ backgroundColor: SURFACE, borderColor: LINE, boxShadow: "0 1px 3px #0000000d" }}>
      {children}
    </div>
  );
}

/** Painel (home) com a Régua de validade — tela inicial atual do Trade+ Gestão. */
export function PainelHomeMock({ className = "" }: { className?: string }) {
  const regua = [
    { label: "Vencidos", n: 12, pct: 6, color: RED, sub: "retirar da gôndola" },
    { label: "Críticos (≤10d)", n: 31, pct: 15, color: AMBER, sub: "rebaixa ou desova" },
    { label: "Atenção (11–20d)", n: 27, pct: 13, color: BLUE, sub: "planejar ação" },
    { label: "Seguros (+20d)", n: 138, pct: 66, color: GREEN, sub: "sem risco imediato" },
  ];
  const kpis = [
    ["Visitas no mês", "184", "+12% vs mês anterior"],
    ["Em andamento hoje", "3", "de 9 previstas"],
    ["Cobertura da rota", "92%", "planejado × realizado"],
    ["Lançamentos no mês", "208", "validade conferida"],
  ];
  return (
    <Shell active="painel" className={className} height={400}>
      <p className="text-[0.9375rem] font-extrabold tracking-tight" style={{ color: TEXT }}>
        Olá, Camila.
      </p>
      <p className="text-[0.625rem]" style={{ color: MUTED }}>
        quinta-feira, 10 de dezembro · validade em gôndola, visitas e cadastro da operação
      </p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Lançamentos", "Visitas", "Rotas", "Produtos", "Lojas", "Usuários"].map((q) => (
          <span key={q} className="rounded-lg border px-2.5 py-1 text-[0.5938rem] font-medium" style={{ backgroundColor: SURFACE, borderColor: LINE, color: TEXT }}>
            {q}
          </span>
        ))}
      </div>
      <Card className="mt-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[0.6875rem] font-bold" style={{ color: TEXT }}>
            Régua de validade
          </p>
          <span className="text-[0.5938rem] font-semibold" style={{ color: ORANGE }}>
            Abrir lançamentos
          </span>
        </div>
        <p className="text-[0.5938rem]" style={{ color: MUTED }}>
          208 itens ativos em 24 lojas · <b style={{ color: RED }}>43 precisam de ação agora</b>
        </p>
        <div className="mt-2 flex h-1.5 overflow-hidden rounded-full">
          {regua.map((r) => (
            <span key={r.label} style={{ width: `${r.pct}%`, backgroundColor: r.color }} />
          ))}
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {regua.map((r) => (
            <div key={r.label} className="rounded-lg border p-2" style={{ borderColor: LINE }}>
              <p className="truncate text-[0.5625rem]" style={{ color: MUTED }}>
                {r.label}
              </p>
              <p className="text-[1rem] font-extrabold leading-tight" style={{ color: TEXT }}>
                {r.n}
              </p>
              <p className="truncate text-[0.5312rem]" style={{ color: MUTED }}>
                {r.sub}
              </p>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {kpis.map(([t, v, s]) => (
          <Card key={t} className="!p-2.5">
            <p className="truncate text-[0.5625rem]" style={{ color: MUTED }}>
              {t}
            </p>
            <p className="text-[1rem] font-extrabold leading-tight" style={{ color: TEXT }}>
              {v}
            </p>
            <p className="truncate text-[0.5312rem]" style={{ color: MUTED }}>
              {s}
            </p>
          </Card>
        ))}
      </div>
    </Shell>
  );
}

/** Primeiro acesso: faixa do teste grátis + cartão "Comece por aqui". */
export function ComecePorAquiMock({ className = "" }: { className?: string }) {
  const steps = [
    { label: "Cadastre a primeira loja", done: true },
    { label: "Cadastre seus produtos", done: true },
    { label: "Convide um promotor", done: true },
    { label: "Monte uma rota", done: false, next: true },
    { label: "Registre a primeira visita pelo app", done: false },
  ];
  return (
    <Shell active="painel" trialDays={12} className={className} height={380}>
      <p className="text-[0.9375rem] font-extrabold tracking-tight" style={{ color: TEXT }}>
        Olá, Camila.
      </p>
      <p className="text-[0.625rem]" style={{ color: MUTED }}>
        Sua operação no Trade+ em 5 passos.
      </p>
      <Card className="mt-2.5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[0.75rem] font-bold" style={{ color: TEXT }}>
              Comece por aqui
            </p>
            <p className="text-[0.5938rem]" style={{ color: MUTED }}>
              3 de 5 concluídos · cada passo se marca sozinho
            </p>
          </div>
          <span className="text-[0.5938rem] font-semibold" style={{ color: ORANGE }}>
            Falar com o suporte
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: "#F3F4F6" }}>
          <span className="block h-full rounded-full" style={{ width: "60%", backgroundColor: ORANGE }} />
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {steps.map((s, i) => (
            <li
              key={s.label}
              className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[0.6562rem]"
              style={{ borderColor: s.next ? ORANGE : LINE, backgroundColor: s.next ? "#FFF7ED" : SURFACE }}
            >
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[0.5rem] font-bold text-white"
                style={{ backgroundColor: s.done ? GREEN : s.next ? ORANGE : "#D1D5DB" }}
              >
                {s.done ? "✓" : i + 1}
              </span>
              <span className={s.done ? "line-through" : "font-medium"} style={{ color: s.done ? MUTED : TEXT }}>
                {s.label}
              </span>
              {s.next && (
                <span className="ml-auto text-[0.5938rem] font-semibold" style={{ color: ORANGE }}>
                  Continuar
                </span>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </Shell>
  );
}

function Photo({ label, tone }: { label: string; tone: string }) {
  return (
    <div className="flex h-[3.875rem] items-end rounded-lg p-1.5 text-[0.5312rem] font-semibold text-white" style={{ background: tone }}>
      {label}
    </div>
  );
}

/** Detalhe da visita: presença, antes/depois por categoria, mapa e distância. */
export function VisitaDetalheMock({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.35)] ${className}`} style={{ borderColor: LINE }} aria-hidden>
      <div className="border-b px-4 py-3" style={{ borderColor: LINE }}>
        <p className="text-[0.75rem] font-bold" style={{ color: TEXT }}>Detalhe da visita</p>
        <p className="text-[0.5938rem]" style={{ color: MUTED }}>Mercado Central · Promotor: Rafael S.</p>
      </div>
      <div className="space-y-3 p-4">
        <div className="grid grid-cols-4 gap-1.5">
          {[["Check-in", "08:12"], ["Check-out", "09:47"], ["Tempo", "1h 35"], ["Distância", "18 m"]].map(([t, v]) => (
            <div key={t} className="rounded-lg border px-2 py-1.5" style={{ borderColor: LINE }}>
              <p className="text-[0.5rem] uppercase tracking-wide" style={{ color: MUTED }}>{t}</p>
              <p className="text-[0.75rem] font-bold" style={{ color: TEXT }}>{v}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="text-[0.6562rem] font-bold" style={{ color: TEXT }}>Checklist de fotos · Laticínios</p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-xl border p-2" style={{ borderColor: LINE }}>
            <div>
              <span className="rounded-full px-1.5 py-0.5 text-[0.5312rem] font-semibold" style={{ background: "#FEF3C7", color: "#92400E" }}>Antes</span>
              <div className="mt-1.5"><Photo label="Gôndola · 08:15" tone="linear-gradient(135deg,#9CA3AF,#6B7280)" /></div>
            </div>
            <div>
              <span className="rounded-full px-1.5 py-0.5 text-[0.5312rem] font-semibold" style={{ background: "#DCFCE7", color: "#166534" }}>Depois</span>
              <div className="mt-1.5"><Photo label="Gôndola · 09:40" tone="linear-gradient(135deg,#F97316,#16A34A)" /></div>
            </div>
          </div>
        </div>
        <div className="relative h-[5.375rem] overflow-hidden rounded-xl" style={{ background: "#EEF2E6" }}>
          <div className="absolute inset-x-0 top-[2.375rem] h-3" style={{ background: "#FDF6C3" }} />
          <div className="absolute inset-y-0 left-[60%] w-3" style={{ background: "#FDF6C3" }} />
          <span className="absolute left-[38%] top-[1.625rem] h-3.5 w-3.5 rounded-full border-2 border-white" style={{ background: ORANGE }} />
          <span className="absolute left-[48%] top-[3.125rem] h-3.5 w-3.5 rounded-full border-2 border-white" style={{ background: SIDEBAR }} />
          <span className="absolute bottom-1.5 right-2 rounded bg-white/90 px-1.5 py-0.5 text-[0.5312rem]" style={{ color: MUTED }}>
            <b style={{ color: ORANGE }}>●</b> check-in &nbsp; <b style={{ color: SIDEBAR }}>●</b> loja · 18 m
          </span>
        </div>
      </div>
    </div>
  );
}

/** Rotas: planejado × realizado na semana. */
export function RotasCoberturaMock({ className = "" }: { className?: string }) {
  const rows = [
    ["Rota Centro", "Ana P.", 19, 18],
    ["Rota Zona Norte", "Bruno L.", 14, 12],
    ["Rota Atacarejos", "Carla M.", 13, 13],
    ["Rota Interior", "Diego R.", 9, 6],
  ] as const;
  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.35)] ${className}`} style={{ borderColor: LINE }} aria-hidden>
      <div className="grid grid-cols-3 gap-2 border-b p-4" style={{ borderColor: LINE }}>
        {[["Planejadas", "55"], ["Realizadas", "49"], ["Cobertura", "89%"]].map(([t, v], i) => (
          <div key={t}>
            <p className="text-[0.5625rem] uppercase tracking-wide" style={{ color: MUTED }}>{t}</p>
            <p className="text-[1.25rem] font-extrabold leading-tight" style={{ color: i === 2 ? GREEN : TEXT }}>{v}</p>
          </div>
        ))}
      </div>
      <div className="divide-y" style={{ borderColor: LINE }}>
        {rows.map(([r, p, plan, real]) => {
          const pct = Math.round((real / plan) * 100);
          return (
            <div key={r} className="flex items-center gap-3 px-4 py-2.5 text-[0.6562rem]">
              <div className="w-[38%]">
                <p className="font-semibold" style={{ color: TEXT }}>{r}</p>
                <p className="text-[0.5625rem]" style={{ color: MUTED }}>{p}</p>
              </div>
              <span className="w-12 text-right" style={{ color: MUTED }}>{real}/{plan}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "#F3F4F6" }}>
                <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: pct >= 85 ? GREEN : AMBER }} />
              </div>
              <span className="w-9 text-right font-semibold" style={{ color: TEXT }}>{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Desempenho: ranking por pontos. */
export function RankingMock({ className = "" }: { className?: string }) {
  const rows = [
    ["Ana P.", 312, "100%", "▲ 1"],
    ["Bruno L.", 268, "92%", "="],
    ["Carla M.", 241, "100%", "▲ 2"],
    ["Diego R.", 187, "67%", "▼ 2"],
  ] as const;
  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.35)] ${className}`} style={{ borderColor: LINE }} aria-hidden>
      <div className="border-b px-4 py-3" style={{ borderColor: LINE }}>
        <p className="text-[0.75rem] font-bold" style={{ color: TEXT }}>Ranking do mês</p>
        <p className="text-[0.5938rem]" style={{ color: MUTED }}>pontos gerados pelo trabalho no app, sem digitação extra</p>
      </div>
      {rows.map(([n, pts, foto, mv], i) => (
        <div key={n} className="flex items-center gap-3 border-b px-4 py-2.5 text-[0.6562rem] last:border-0" style={{ borderColor: LINE }}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full text-[0.5625rem] font-bold text-white" style={{ background: i === 0 ? ORANGE : "#9CA3AF" }}>{i + 1}</span>
          <span className="flex-1 font-semibold" style={{ color: TEXT }}>{n}</span>
          <span className="text-[0.5938rem]" style={{ color: MUTED }}>com foto {foto}</span>
          <span className="w-8 text-[0.5938rem]" style={{ color: mv.startsWith("▼") ? RED : GREEN }}>{mv}</span>
          <span className="w-14 text-right font-extrabold" style={{ color: TEXT }}>{pts} pts</span>
        </div>
      ))}
    </div>
  );
}
