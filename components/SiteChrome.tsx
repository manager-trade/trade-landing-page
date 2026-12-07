"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Instagram, Facebook } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { FACEBOOK_URL, INSTAGRAM_URL, LOGIN_URL, REGISTER_URL, TRIAL_LABEL } from "@/lib/links";

/** Header e footer do site no MIV Trade+ (fundo off-white, grafite, laranja). Usados na home e nas páginas internas. */
export const NAV = [
  { label: "Para quem é", href: "/#para-quem" },
  { label: "Recursos", href: "/#recursos" },
  { label: "App", href: "/#app" },
  { label: "Como começar", href: "/#comecar" },
];

export const FOOTER_COLUMNS = [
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

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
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
  );
}

export function SiteFooter() {
  return (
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
  );
}
