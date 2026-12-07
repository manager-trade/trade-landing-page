"use client";

import { BrandMark } from "@/components/BrandMark";
import { PhoneRoteiroMock, PhoneCheckinMock } from "@/components/ProductMocks";
import {
  PainelHomeMock,
  ComecePorAquiMock,
  VisitaDetalheMock,
  RotasCoberturaMock,
  RankingMock,
} from "@/components/PanelMocksV2";
import { FACEBOOK_URL, INSTAGRAM_URL, LOGIN_URL, REGISTER_URL, TRIAL_LABEL, TRIAL_NOTE, WHATSAPP_URL } from "@/lib/links";
import { ArrowRight, Camera, MapPin, CalendarClock, Trophy, FileSpreadsheet, Building2, Truck, Factory, Check, MessageCircle, Clock, Mail, Menu, X, Instagram, Facebook } from "lucide-react";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { MapRoutes } from "@/components/MapRoutes";

const ORANGE = "#EA580C";

const NAV = [
  { label: "Para quem é", href: "#para-quem" },
  { label: "Recursos", href: "#recursos" },
  { label: "App", href: "#app" },
  { label: "Como começar", href: "#comecar" },
];

const FOOTER_COLUMNS = [
  {
    title: "Produto",
    links: [
      { label: "Recursos", href: "/#recursos" },
      { label: "App Mobile", href: "/#app" },
      { label: "Como começar", href: "/#comecar" },
    ],
  },
  {
    title: "Soluções",
    links: [
      { label: "Gestão de Promotores", href: "/software-gestao-promotores" },
      { label: "App para Promotor", href: "/aplicativo-para-promotor-de-vendas" },
      { label: "Trade Marketing", href: "/software-de-trade-marketing" },
      { label: "Roteirização", href: "/roteirizacao-de-promotores" },
      { label: "Check-in GPS", href: "/check-in-gps-pdv" },
      { label: "Controle de Validade", href: "/controle-de-validade-pdv" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre Nós", href: "/sobre" },
      { label: "Parceiros", href: "/parceiros" },
      { label: "Fale Conosco", href: "/#contato" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Termos de Uso", href: "/termos" },
      { label: "Política de Privacidade", href: "/politica-de-privacidade" },
      { label: "LGPD", href: "/lgpd" },
    ],
  },
];

function Cta({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(234,88,12,0.9)] hover:bg-[#C2410C]">
        {TRIAL_LABEL} <ArrowRight className="h-4 w-4" />
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold ${dark ? "border-white/20 text-white hover:border-orange-400" : "border-[#EBE8E4] bg-white text-[#111827] hover:border-[#EA580C]"}`}>
        <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
      </a>
    </div>
  );
}

function Feature({ kicker, title, text, bullets, mock, flip = false }: { kicker: string; title: string; text: string; bullets: string[]; mock: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>
        <p className="text-sm font-semibold text-[#EA580C]">{kicker}</p>
        <h3 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">{text}</p>
        <ul className="mt-6 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" /> {b}
            </li>
          ))}
        </ul>
      </div>
      <div className={flip ? "lg:order-1" : ""}>{mock}</div>
    </div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="bg-[#F6F5F3] text-[#111827]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#EBE8E4] bg-[#F6F5F3]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Trade+"><BrandMark size="md" tone="light" /></Link>
          <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-[#EA580C]">{n.label}</a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a href={LOGIN_URL} className="text-sm font-semibold text-slate-700 hover:text-[#EA580C]">Entrar</a>
            <a href={REGISTER_URL} className="rounded-full bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C2410C]">{TRIAL_LABEL}</a>
          </div>
          <button type="button" className="rounded-lg p-2 text-slate-700 md:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#EBE8E4] bg-[#F6F5F3] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white">{n.label}</a>
              ))}
              <a href={LOGIN_URL} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700">Entrar</a>
              <a href={REGISTER_URL} className="mt-2 rounded-full bg-[#EA580C] px-4 py-2.5 text-center text-sm font-semibold text-white">{TRIAL_LABEL}</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ backgroundImage: "radial-gradient(ellipse 60% 55% at 15% 0%, rgba(234,88,12,0.10), transparent 60%), radial-gradient(ellipse 50% 50% at 95% 40%, rgba(22,163,74,0.08), transparent 60%)" }}>
      <MapRoutes tone="light" className="pointer-events-none absolute inset-0 h-full w-full" />
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8 lg:pt-20">
        <div className="reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EBE8E4] bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" /> Gestão de trade marketing no PDV
          </span>
          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Cada visita no PDV <span className="text-[#EA580C]">comprovada</span>. Cada validade sob controle.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            Rotas, check-in com foto e GPS, antes e depois por categoria e régua de validade em gôndola — no painel web e no app do promotor.
          </p>
          <div className="mt-8"><Cta /></div>
          <p className="mt-3 text-xs text-slate-500">{TRIAL_NOTE}</p>
        </div>
        <div className="reveal-up" style={{ animationDelay: "0.15s" }}><PainelHomeMock /></div>
      </section>
      </div>

      {/* Prova rápida */}
      <section className="border-y border-[#EBE8E4] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-5 lg:px-8">
          {[
            [Camera, "Foto + GPS", "em todo check-in e check-out"],
            [Check, "Antes e depois", "checklist de fotos por categoria"],
            [CalendarClock, "Régua de validade", "vencidos, críticos e atenção"],
            [Trophy, "Ranking automático", "pontos sem digitação extra"],
            [FileSpreadsheet, "Excel em 1 clique", "relatórios para a indústria"],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Camera;
            return (
              <div key={t as string} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]"><I className="h-4.5 w-4.5" /></span>
                <div>
                  <p className="text-sm font-bold">{t as string}</p>
                  <p className="text-xs text-slate-500">{d as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Para quem é */}
      <section id="para-quem" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#EA580C]">Para quem é</p>
        <h2 className="mt-2 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Feito para quem tem equipe de trade atuando no PDV</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [Building2, "Representação", "Organize produtos por representada e mostre a cada indústria o que foi feito em cada loja — com foto, GPS e horário."],
            [Truck, "Distribuidor", "Coordene promotores em várias redes, cubra a rota da semana e reduza perdas com a régua de validade."],
            [Factory, "Indústria", "Acompanhe a execução da sua marca no ponto de venda, com equipe própria ou terceirizada, e o preço praticado."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Building2;
            return (
              <div key={t as string} className="rounded-2xl border border-[#EBE8E4] bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-white"><I className="h-5 w-5" /></span>
                <p className="mt-5 text-xl font-bold">{t as string}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="scroll-mt-20 border-t border-[#EBE8E4] bg-white py-20">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          <Feature
            kicker="Visita comprovada"
            title="A prova do que foi feito em cada loja"
            text="Check-in e check-out com foto e GPS. O painel mostra o tempo na loja e a distância entre o promotor e o endereço cadastrado."
            bullets={["Checklist de fotos por categoria: antes e depois", "Mapa da loja × local do check-in", "Visitas filtradas por promotor, região e período"]}
            mock={<VisitaDetalheMock />}
          />
          <Feature
            flip
            kicker="Rotas e cobertura"
            title="Planejado × realizado, toda semana"
            text="Monte a rota semanal de cada promotor e veja a cobertura em tempo real — incluindo visitas fora da rota."
            bullets={["Rotas por dia da semana e por promotor", "Cobertura em % por rota", "Ao vivo: posição da equipe no mapa"]}
            mock={<RotasCoberturaMock />}
          />
          <Feature
            kicker="Desempenho"
            title="Ranking que motiva sem planilha"
            text="Os pontos saem do trabalho registrado no app: visitas na rota, fotos e lançamentos de validade. Ninguém digita nada a mais."
            bullets={["Ranking mensal por promotor", "% na rota e % com foto", "Comparação com o mês anterior"]}
            mock={<RankingMock />}
            flip
          />
        </div>
      </section>

      {/* App */}
      <section id="app" className="map-ground relative scroll-mt-20 overflow-hidden py-20 text-white">
        <MapRoutes className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex justify-center gap-4">
            <PhoneRoteiroMock className="w-[220px]" />
            <PhoneCheckinMock className="mt-10 hidden w-[220px] sm:block" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#16A34A]">App do promotor</p>
            <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Roteiro do dia na palma da mão</h2>
            <ul className="mt-6 space-y-3 text-slate-300">
              {["Roteiro do dia com ordem e status da visita", "Check-in e check-out com câmera e GPS", "Checklist de fotos por categoria: antes e depois", "Validade por EAN, lote e conferência"].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" /> {b}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-400">Disponível para Android e iPhone.</p>
          </div>
        </div>
      </section>

      {/* Como começar */}
      <section id="comecar" className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#EA580C]">Como começar</p>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">14 dias grátis, com o caminho já marcado</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            Crie a conta, e o painel guia você do cadastro da primeira loja à primeira visita pelo app. Cada passo se marca sozinho.
          </p>
          <ol className="mt-6 space-y-2 text-sm text-slate-700">
            {["Cadastre lojas e produtos", "Convide os promotores", "Monte a rota", "Registre a primeira visita pelo app"].map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] text-xs font-bold text-white">{i + 1}</span> {s}
              </li>
            ))}
          </ol>
          <div className="mt-8"><Cta /></div>
        </div>
        <ComecePorAquiMock />
      </section>

      {/* CTA final + contato */}
      <section id="contato" className="scroll-mt-20 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#111827] px-8 py-14 text-white sm:px-14" style={{ backgroundImage: `radial-gradient(ellipse 60% 80% at 100% 0%, ${ORANGE}55, transparent 60%)` }}>
          <MapRoutes className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
          <h2 className="relative max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Coloque sua equipe de trade no mapa hoje</h2>
          <p className="relative mt-3 max-w-xl text-slate-300">Teste com a sua operação real. Se tiver dúvida, o suporte responde pelo WhatsApp.</p>
          <div className="relative mt-8"><Cta dark /></div>
          <div className="relative mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#EA580C]" /> suporte@trademanager.com.br</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#EA580C]" /> Seg–Sex 8h–18h</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#EBE8E4] bg-white py-14 text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div>
              <Link href="/" aria-label="Trade+"><BrandMark size="lg" tone="light" /></Link>
              <p className="mt-4 text-sm leading-relaxed">Trade+ — gestão de promotores e execução nos pontos de venda, pela Trade Manager.</p>
              <div className="mt-5 flex gap-2">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F5F3] transition-colors hover:bg-[#EA580C] hover:text-white"><Instagram className="h-4 w-4" /></a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F5F3] transition-colors hover:bg-[#EA580C] hover:text-white"><Facebook className="h-4 w-4" /></a>
              </div>
            </div>
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-sm font-semibold text-[#111827]">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}><Link href={link.href} className="text-sm transition-colors hover:text-[#EA580C]">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#EBE8E4] pt-6 text-center text-xs text-slate-500">© 2026 Trade Manager Soluções em Trade Marketing Ltda. Todos os direitos reservados.</div>
        </div>
      </footer>
    </main>
  );
}
