import { PhoneRoteiroMock, PhoneCheckinMock } from "@/components/ProductMocks";
import {
  PainelHomeMock,
  ComecePorAquiMock,
  VisitaDetalheMock,
  RotasCoberturaMock,
  RankingMock,
} from "@/components/PanelMocksV2";
import { REGISTER_URL, TRIAL_LABEL, TRIAL_NOTE, WHATSAPP_URL } from "@/lib/links";
import { ArrowRight, Camera, MapPin, CalendarClock, Trophy, FileSpreadsheet, Building2, Truck, Factory, Check, MessageCircle, Clock, Mail } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { MapRoutes } from "@/components/MapRoutes";
import { StoreButtons } from "@/components/StoreButtons";

const ORANGE = "#EA580C";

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

const H2 = "text-balance text-[clamp(1.875rem,3vw,2.75rem)] font-extrabold leading-tight tracking-tight";

/** Uma parte da página = uma seção do tamanho da tela (descontando o header). */
function Screen({ id, className = "", style, bg, children }: { id?: string; className?: string; style?: CSSProperties; bg?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} style={style} className={`relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center py-16 lg:py-20 ${className}`}>
      {bg}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function Feature({ kicker, title, text, bullets, mock, flip = false }: { kicker: string; title: string; text: string; bullets: string[]; mock: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "lg:order-2" : ""}>
        <p className="text-sm font-semibold text-[#EA580C]">{kicker}</p>
        <h3 className={`mt-2 ${H2} text-[#111827]`}>{title}</h3>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-600">{text}</p>
        <ul className="mt-6 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-base text-slate-700">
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
  return (
    <main className="bg-[#F6F5F3] text-[#111827]">
      <SiteHeader />

      {/* 1 · Hero + destaques (uma tela) */}
      <section className="map-ground relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden text-white">
        <MapRoutes className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 py-10 sm:px-6 xl:py-14 lg:grid-cols-[1fr_1.15fr] lg:px-8">
          <div className="reveal-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" /> Gestão de trade marketing no PDV
            </span>
            <h1 className="mt-5 text-balance text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              Cada visita no PDV <span className="text-[#EA580C]">comprovada</span>. Cada validade sob controle.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              Rotas, check-in com foto e GPS, antes e depois por categoria e régua de validade em gôndola — no painel web e no app do promotor.
            </p>
            <div className="mt-8"><Cta dark /></div>
            <p className="mt-3 text-xs text-slate-400">{TRIAL_NOTE}</p>
          </div>
          <div className="reveal-up drop-shadow-[0_30px_80px_rgba(234,88,12,0.35)]" style={{ animationDelay: "0.15s" }}><PainelHomeMock /></div>
        </div>
        <div className="relative border-t border-white/10 bg-[#111827]/80 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-5 lg:px-8">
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EA580C]/15 text-orange-400"><I className="h-4.5 w-4.5" /></span>
                  <div>
                    <p className="text-sm font-bold">{t as string}</p>
                    <p className="text-xs text-slate-400">{d as string}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2 · Para quem é */}
      <Screen id="para-quem" className="bg-[#0b1220] text-white">
        <p className="text-sm font-semibold text-orange-400">Para quem é</p>
        <h2 className={`mt-2 max-w-3xl ${H2} text-white`}>Feito para quem tem equipe de trade atuando no PDV</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [Building2, "Representação", "Organize produtos por representada e mostre a cada indústria o que foi feito em cada loja — com foto, GPS e horário."],
            [Truck, "Distribuidor", "Coordene promotores em várias redes, cubra a rota da semana e reduza perdas com a régua de validade."],
            [Factory, "Indústria", "Acompanhe a execução da sua marca no ponto de venda, com equipe própria ou terceirizada, e o preço praticado."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Building2;
            return (
              <div key={t as string} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EA580C] text-white"><I className="h-5 w-5" /></span>
                <p className="mt-5 text-xl font-bold">{t as string}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{d as string}</p>
              </div>
            );
          })}
        </div>
      </Screen>

      {/* 3 · Recursos: uma tela por recurso */}
      <Screen id="recursos" className="bg-white">
        <Feature
          kicker="Visita comprovada"
          title="A prova do que foi feito em cada loja"
          text="Check-in e check-out com foto e GPS. O painel mostra o tempo na loja e a distância entre o promotor e o endereço cadastrado."
          bullets={["Checklist de fotos por categoria: antes e depois", "Mapa da loja × local do check-in", "Visitas filtradas por promotor, região e período"]}
          mock={<VisitaDetalheMock />}
        />
      </Screen>
      <Screen className="bg-[#F6F5F3]">
        <Feature
          flip
          kicker="Rotas e cobertura"
          title="Planejado × realizado, toda semana"
          text="Monte a rota semanal de cada promotor e veja a cobertura em tempo real — incluindo visitas fora da rota."
          bullets={["Rotas por dia da semana e por promotor", "Cobertura em % por rota", "Ao vivo: posição da equipe no mapa"]}
          mock={<RotasCoberturaMock />}
        />
      </Screen>
      <Screen className="bg-white">
        <Feature
          kicker="Desempenho"
          title="Ranking que motiva sem planilha"
          text="Os pontos saem do trabalho registrado no app: visitas na rota, fotos e lançamentos de validade. Ninguém digita nada a mais."
          bullets={["Ranking mensal por promotor", "% na rota e % com foto", "Comparação com o mês anterior"]}
          mock={<RankingMock />}
        />
      </Screen>

      {/* 4 · App */}
      <Screen id="app" className="map-ground overflow-hidden text-white" bg={<MapRoutes className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center gap-4">
            <PhoneRoteiroMock className="w-[13.75rem] xl:w-[15rem]" />
            <PhoneCheckinMock className="mt-10 hidden w-[13.75rem] sm:block xl:w-[15rem]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#16A34A]">App do promotor</p>
            <h2 className={`mt-2 ${H2}`}>Roteiro do dia na palma da mão</h2>
            <ul className="mt-6 space-y-3 text-slate-300">
              {["Roteiro do dia com ordem e status da visita", "Check-in e check-out com câmera e GPS", "Checklist de fotos por categoria: antes e depois", "Validade por EAN, lote e conferência"].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-base"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#EA580C]" /> {b}</li>
              ))}
            </ul>
            <StoreButtons className="mt-8" />
            <p className="mt-3 text-xs text-slate-400">Disponível para Android e iPhone.</p>
          </div>
        </div>
      </Screen>

      {/* 5 · Como começar */}
      <Screen id="comecar" className="bg-[#F6F5F3]">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-[#EA580C]">Como começar</p>
            <h2 className={`mt-2 ${H2}`}>14 dias grátis, com o caminho já marcado</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              Crie a conta, e o painel guia você do cadastro da primeira loja à primeira visita pelo app. Cada passo se marca sozinho.
            </p>
            <ol className="mt-6 space-y-2 text-base text-slate-700">
              {["Cadastre lojas e produtos", "Convide os promotores", "Monte a rota", "Registre a primeira visita pelo app"].map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] text-xs font-bold text-white">{i + 1}</span> {s}
                </li>
              ))}
            </ol>
            <div className="mt-8"><Cta /></div>
          </div>
          <ComecePorAquiMock />
        </div>
      </Screen>

      {/* 6 · Chamada final + contato */}
      <Screen id="contato" className="bg-[#0b1220] text-white" style={{ backgroundImage: `radial-gradient(ellipse 60% 70% at 100% 0%, ${ORANGE}40, transparent 60%)` }} bg={<MapRoutes className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />}>
        <h2 className={`max-w-3xl ${H2} sm:text-5xl`}>Coloque sua equipe de trade no mapa hoje</h2>
        <p className="mt-4 max-w-xl text-lg text-slate-300">Teste com a sua operação real. Se tiver dúvida, o suporte responde pelo WhatsApp.</p>
        <div className="mt-8"><Cta dark /></div>
        <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
          <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#EA580C]" /> suporte@trademanager.com.br</span>
          <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#EA580C]" /> Seg–Sex 8h–18h</span>
        </div>
      </Screen>

      <SiteFooter />
    </main>
  );
}
