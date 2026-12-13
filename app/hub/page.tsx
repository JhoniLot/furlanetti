"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AuthorizationStatus,
  CallStatus,
  DealStage,
  HubDatabase,
  ProductionStatus,
  UserRole,
} from "@/lib/types";

type HubTab =
  | "summary"
  | "calls"
  | "invites"
  | "production"
  | "kpis"
  | "commercial"
  | "cms";

export default function HubPage() {
  const [db, setDb] = useState<HubDatabase | null>(null);
  const [role, setRole] = useState<UserRole>("coordenacao");
  const [tab, setTab] = useState<HubTab>("calls");
  const [saving, setSaving] = useState(false);

  // Novo convite (Caio)
  const [newOrg, setNewOrg] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [newBudget, setNewBudget] = useState("");
  const [newDate, setNewDate] = useState("");

  // Nova produção
  const [prodTitle, setProdTitle] = useState("");
  const [prodFront, setProdFront] = useState<"Ligacoes" | "Podcast" | "Palestra" | "Reels">("Ligacoes");
  const [prodResp, setProdResp] = useState("Editor Dedicado");
  const [prodChannel, setProdChannel] = useState<"Instagram" | "YouTube" | "TikTok" | "LinkedIn">("Instagram");

  // Novo negócio comercial
  const [dealClient, setDealClient] = useState("");
  const [dealOrigin, setDealOrigin] = useState("Site Público");
  const [dealValue, setDealValue] = useState("");

  async function loadDb() {
    const res = await fetch("/api/hub", { cache: "no-store" });
    const data = (await res.json()) as HubDatabase;
    setDb(data);
  }

  useEffect(() => {
    loadDb();
  }, []);

  async function postAction(action: string, payload: unknown) {
    setSaving(true);
    await fetch("/api/hub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
    await loadDb();
    setSaving(false);
  }

  if (!db) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        Carregando Furla Intelligence Hub...
      </div>
    );
  }

  const pendingAuthCount = db.calls.filter(
    (c) => c.authorizationStatus !== "assinada"
  ).length;
  const pendingInvitesCount = db.invites.filter(
    (i) => i.decision === "pendente"
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-slate-400 hover:text-white">
              ← Site Público
            </Link>
            <span className="text-slate-700">|</span>
            <h1 className="text-lg font-bold text-white">
              Furla Intelligence Hub
            </h1>
            {saving && (
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">
                Salvando...
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs text-slate-400">Função:</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-white"
            >
              <option value="coordenacao">Coordenação (Caio)</option>
              <option value="editor">Editor de Cortes</option>
              <option value="produtora">Produtora de Cortes</option>
              <option value="rafael">Rafael</option>
            </select>
            <Link
              href="/rafael"
              className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Modo Celular (Rafael)
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        {/* KPIs Diários */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Inscrições em Ligações</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {db.calls.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Autorizações Pendentes</p>
            <p className="mt-1 text-2xl font-bold text-amber-400">
              {pendingAuthCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Convites Aguardando Rafael</p>
            <p className="mt-1 text-2xl font-bold text-emerald-400">
              {pendingInvitesCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Produções Ativas</p>
            <p className="mt-1 text-2xl font-bold text-sky-400">
              {db.productions.length}
            </p>
          </div>
        </section>

        {/* Navegação de Abas */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: "summary", label: "Resumo Semanal" },
            { id: "calls", label: "Programa de Ligações" },
            { id: "invites", label: "Convites & Parcerias" },
            { id: "production", label: "Produção & Drive" },
            { id: "kpis", label: "KPIs & Mídia Paga" },
            { id: "commercial", label: "Comercial & Receita" },
            { id: "cms", label: "Editor da Home (CMS)" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as HubTab)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                tab === item.id
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ABA 0: RESUMO SEMANAL */}
        {tab === "summary" && (
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-base font-semibold text-white">
                Itens que exigem ação ({role})
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200">
                  <strong>{pendingAuthCount}</strong> inscrição(ões) com autorização pendente antes da gravação/publicação.
                </li>
                <li className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-emerald-200">
                  <strong>{pendingInvitesCount}</strong> convite(s) aguardando decisão do Rafael pelo celular.
                </li>
                <li className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-sky-200">
                  <strong>
                    {db.productions.filter((p) => p.status === "revisao_humana").length}
                  </strong>{" "}
                  peça(s) em revisão humana aguardando liberação para publicação.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-base font-semibold text-white">
                Resumo de Receita & Negociação
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-slate-950 p-4">
                  <p className="text-xs text-slate-400">Em negociação</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    R${" "}
                    {(db.commercialDeals || [])
                      .filter((d) => d.stage !== "concluido")
                      .reduce((acc, d) => acc + d.value, 0)
                      .toLocaleString("pt-BR")}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-950 p-4">
                  <p className="text-xs text-slate-400">Base Furla News</p>
                  <p className="mt-1 text-xl font-bold text-emerald-400">
                    {(db.furlaNews?.[0]?.totalBase || 0).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ABA 1: LIGAÇÕES */}
        {tab === "calls" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                Fichas do Programa de Ligações
              </h2>
              <span className="text-xs text-slate-400">
                Localize autorização, episódio, corte e pendência na mesma ficha
              </span>
            </div>
            <div className="grid gap-4">
              {db.calls.map((call) => (
                <div
                  key={call.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-mono text-slate-300">
                          {call.id}
                        </span>
                        <h3 className="font-semibold text-white">
                          {call.name}
                        </h3>
                        <span className="text-xs text-slate-400">
                          {call.handle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Origem: {call.source} ({call.originCampaign}) • WhatsApp:{" "}
                        {call.phone}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <select
                        value={call.status}
                        onChange={(e) =>
                          postAction("update_call", {
                            id: call.id,
                            status: e.target.value as CallStatus,
                          })
                        }
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                      >
                        <option value="inscrito">Inscrito</option>
                        <option value="triagem">Triagem</option>
                        <option value="agendado">Agendado</option>
                        <option value="gravado">Gravado</option>
                        <option value="edicao">Em edição</option>
                        <option value="publicado">Publicado</option>
                      </select>

                      <select
                        value={call.authorizationStatus}
                        onChange={(e) =>
                          postAction("update_call", {
                            id: call.id,
                            authorizationStatus: e.target
                              .value as AuthorizationStatus,
                          })
                        }
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          call.authorizationStatus === "assinada"
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                            : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                        }`}
                      >
                        <option value="pendente">Autorização: Pendente</option>
                        <option value="enviada">Autorização: Enviada</option>
                        <option value="assinada">Autorização: Assinada</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 border-t border-slate-800 pt-3 text-xs text-slate-300 sm:grid-cols-3">
                    <div>
                      <span className="text-slate-500">Episódio / Corte:</span>{" "}
                      {call.episodeId || "—"} / {call.clipId || "—"}
                    </div>
                    <div>
                      <span className="text-slate-500">Arquivo Autorização:</span>{" "}
                      {call.authorizationLink || "Não vinculado"}
                    </div>
                    <div>
                      <span className="text-slate-500">Pendência:</span>{" "}
                      {call.pendingAction}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABA 2: CONVITES */}
        {tab === "invites" && (
          <section className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAction("create_invite", {
                  organizer: newOrg,
                  topic: newTopic,
                  budget: newBudget,
                  eventDate: newDate,
                  agendaChecked: true,
                  channel: "whatsapp",
                });
                setNewOrg("");
                setNewTopic("");
                setNewBudget("");
                setNewDate("");
              }}
              className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-5"
            >
              <input
                required
                value={newOrg}
                onChange={(e) => setNewOrg(e.target.value)}
                placeholder="Organizador / Empresa"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <input
                required
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="Tema / Proposta"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <input
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                placeholder="Orçamento"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                + Registrar Convite
              </button>
            </form>

            <div className="grid gap-4">
              {db.invites.map((inv) => (
                <div
                  key={inv.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-mono text-slate-300">
                          {inv.id}
                        </span>
                        <span className="rounded bg-sky-500/10 px-2 py-0.5 text-xs uppercase text-sky-300">
                          {inv.type}
                        </span>
                        <h3 className="font-semibold text-white">
                          {inv.organizer}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-slate-300">{inv.topic}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Data: {inv.eventDate || "A definir"} • Orçamento:{" "}
                        {inv.budget} • Canal: {inv.channel}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        inv.decision === "aprovar"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : inv.decision === "recusar"
                          ? "bg-rose-500/20 text-rose-300"
                          : inv.decision === "negociar"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      Decisão: {inv.decision.toUpperCase()}
                    </span>
                  </div>
                  <div className="mt-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
                    Próximo passo: {inv.nextStep}{" "}
                    {inv.decisionNote && `• Nota Rafael: "${inv.decisionNote}"`}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABA 3: PRODUÇÃO & DRIVE */}
        {tab === "production" && (
          <section className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAction("create_production", {
                  title: prodTitle,
                  front: prodFront,
                  responsible: prodResp,
                  channel: prodChannel,
                  authorizationOk: true,
                });
                setProdTitle("");
              }}
              className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-5"
            >
              <input
                required
                value={prodTitle}
                onChange={(e) => setProdTitle(e.target.value)}
                placeholder="Título da produção"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <select
                value={prodFront}
                onChange={(e) =>
                  setProdFront(
                    e.target.value as "Ligacoes" | "Podcast" | "Palestra" | "Reels"
                  )
                }
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              >
                <option value="Ligacoes">Frente: Ligações</option>
                <option value="Reels">Frente: Reels</option>
                <option value="Podcast">Frente: Podcast</option>
                <option value="Palestra">Frente: Palestra</option>
              </select>
              <input
                value={prodResp}
                onChange={(e) => setProdResp(e.target.value)}
                placeholder="Responsável"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <select
                value={prodChannel}
                onChange={(e) =>
                  setProdChannel(
                    e.target.value as "Instagram" | "YouTube" | "TikTok" | "LinkedIn"
                  )
                }
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              >
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="TikTok">TikTok</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                + Criar Produção
              </button>
            </form>

            <div className="grid gap-4">
              {db.productions.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-mono text-slate-300">
                          {prod.id}
                        </span>
                        <h3 className="font-semibold text-white">
                          {prod.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Pasta Drive: <code className="text-slate-300">{prod.driveFolderPath}</code>
                      </p>
                    </div>

                    <select
                      value={prod.status}
                      onChange={(e) =>
                        postAction("update_production", {
                          id: prod.id,
                          status: e.target.value as ProductionStatus,
                        })
                      }
                      className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                    >
                      <option value="briefing">01_Briefing</option>
                      <option value="brutos_recebidos">02_Brutos</option>
                      <option value="em_edicao">03_Edicao</option>
                      <option value="revisao_humana">Revisão Humana</option>
                      <option value="aprovado">04_Aprovados</option>
                      <option value="publicado">05_Publicados</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABA 5: KPIs & MÍDIA PAGA */}
        {tab === "kpis" && (
          <section className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(db.channelMetrics || []).map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {m.channel}
                    </span>
                    <span className="text-xs text-emerald-400">
                      {m.growth30d}
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-bold text-white">
                    {m.followers.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-xs text-slate-400">
                    Alcance/Views: {m.reachOrViews.toLocaleString("pt-BR")} •{" "}
                    {m.engagementRate}
                  </p>
                  <p className="mt-2 border-t border-slate-800 pt-2 text-[11px] text-slate-500">
                    Fonte: {m.sourceNote} ({m.lastUpdated})
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h3 className="mb-3 text-sm font-semibold text-white">
                Mídia Paga (Instagram & YouTube)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="py-2">Campanha</th>
                      <th className="py-2">Plataforma</th>
                      <th className="py-2">Investimento</th>
                      <th className="py-2">CTR / CPC</th>
                      <th className="py-2">Inscrições</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {(db.paidMedia || []).map((ad) => (
                      <tr key={ad.id}>
                        <td className="py-2.5 font-medium text-white">
                          {ad.name}
                        </td>
                        <td className="py-2.5">{ad.platform}</td>
                        <td className="py-2.5">
                          R$ {ad.investment.toLocaleString("pt-BR")}
                        </td>
                        <td className="py-2.5">
                          {ad.ctr} / {ad.cpc}
                        </td>
                        <td className="py-2.5 text-emerald-400">
                          {ad.registrations}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ABA 6: COMERCIAL & RECEITA */}
        {tab === "commercial" && (
          <section className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAction("create_deal", {
                  client: dealClient,
                  origin: dealOrigin,
                  value: dealValue,
                });
                setDealClient("");
                setDealValue("");
              }}
              className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-4"
            >
              <input
                required
                value={dealClient}
                onChange={(e) => setDealClient(e.target.value)}
                placeholder="Cliente / Marca"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <input
                value={dealOrigin}
                onChange={(e) => setDealOrigin(e.target.value)}
                placeholder="Origem (Site, Direct, LinkedIn...)"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <input
                required
                type="number"
                value={dealValue}
                onChange={(e) => setDealValue(e.target.value)}
                placeholder="Valor (R$)"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                + Nova Oportunidade
              </button>
            </form>

            <div className="grid gap-4">
              {(db.commercialDeals || []).map((deal) => (
                <div
                  key={deal.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                >
                  <div>
                    <h3 className="font-semibold text-white">{deal.client}</h3>
                    <p className="text-xs text-slate-400">
                      Origem: {deal.origin} • Valor: R${" "}
                      {deal.value.toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <select
                    value={deal.stage}
                    onChange={(e) =>
                      postAction("update_deal", {
                        id: deal.id,
                        stage: e.target.value as DealStage,
                      })
                    }
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                  >
                    <option value="proposta">Proposta</option>
                    <option value="aprovacao">Aprovação</option>
                    <option value="contrato">Contrato</option>
                    <option value="entrega">Entrega</option>
                    <option value="pagamento">Pagamento</option>
                    <option value="concluido">Concluído</option>
                  </select>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ABA 4: CMS DA HOME */}
        {tab === "cms" && (
          <section className="max-w-2xl rounded-xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="mb-4 text-base font-semibold text-white">
              Editar Home Pública (sem mexer no código)
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                postAction("update_home", db.homeConfig);
              }}
              className="space-y-4"
            >
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Badge de lançamento
                </label>
                <input
                  value={db.homeConfig.badge}
                  onChange={(e) =>
                    setDb({
                      ...db,
                      homeConfig: { ...db.homeConfig, badge: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Chamada principal (Headline)
                </label>
                <input
                  value={db.homeConfig.headline}
                  onChange={(e) =>
                    setDb({
                      ...db,
                      homeConfig: {
                        ...db.homeConfig,
                        headline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Subtítulo
                </label>
                <textarea
                  rows={2}
                  value={db.homeConfig.subheadline}
                  onChange={(e) =>
                    setDb({
                      ...db,
                      homeConfig: {
                        ...db.homeConfig,
                        subheadline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    URL do Vídeo (Embed)
                  </label>
                  <input
                    value={db.homeConfig.videoUrl}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        homeConfig: {
                          ...db.homeConfig,
                          videoUrl: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    Texto do Botão (CTA)
                  </label>
                  <input
                    value={db.homeConfig.ctaLabel}
                    onChange={(e) =>
                      setDb({
                        ...db,
                        homeConfig: {
                          ...db.homeConfig,
                          ctaLabel: e.target.value,
                        },
                      })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Publicar alterações na Home
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
