"use client";

import { useEffect, useState } from "react";

export function PublicForms() {
  const [originCampaign, setOriginCampaign] = useState("ORGANICO_SITE");
  const [activeTab, setActiveTab] = useState<"call" | "invite">("call");

  // Call form
  const [callName, setCallName] = useState("");
  const [callHandle, setCallHandle] = useState("");
  const [callPhone, setCallPhone] = useState("");
  const [callEmail, setCallEmail] = useState("");
  const [callNotes, setCallNotes] = useState("");
  const [callFeedback, setCallFeedback] = useState("");

  // Invite form
  const [inviteType, setInviteType] = useState("palestra");
  const [organizer, setOrganizer] = useState("");
  const [contactName, setContactName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [topic, setTopic] = useState("");
  const [budget, setBudget] = useState("");
  const [inviteFeedback, setInviteFeedback] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmCampaign = params.get("utm_campaign");
    if (utmSource || utmCampaign) {
      setOriginCampaign(
        [utmSource, utmCampaign].filter(Boolean).join("_").toUpperCase()
      );
    }
  }, []);

  async function handleCallSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCallFeedback("Enviando...");
    const res = await fetch("/api/hub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_call",
        payload: {
          name: callName,
          handle: callHandle,
          phone: callPhone,
          email: callEmail,
          notes: callNotes,
          source: "site",
          originCampaign,
        },
      }),
    });
    if (res.ok) {
      setCallFeedback("Inscrição registrada no Hub com sucesso!");
      setCallName("");
      setCallHandle("");
      setCallPhone("");
      setCallEmail("");
      setCallNotes("");
    } else {
      setCallFeedback("Erro ao enviar inscrição.");
    }
  }

  async function handleInviteSubmit(e: React.FormEvent) {
    e.preventDefault();
    setInviteFeedback("Enviando...");
    const res = await fetch("/api/hub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_invite",
        payload: {
          type: inviteType,
          organizer,
          contactName,
          eventDate,
          topic,
          budget,
          channel: "site",
        },
      }),
    });
    if (res.ok) {
      setInviteFeedback("Convite encaminhado para a coordenação no Hub!");
      setOrganizer("");
      setContactName("");
      setEventDate("");
      setTopic("");
      setBudget("");
    } else {
      setInviteFeedback("Erro ao enviar convite.");
    }
  }

  return (
    <section
      id="inscricao"
      className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("call")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeTab === "call"
                ? "bg-emerald-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Programa de Ligações
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("invite")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeTab === "invite"
                ? "bg-emerald-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Convite / Parceria
          </button>
        </div>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
          Origem: {originCampaign}
        </span>
      </div>

      {activeTab === "call" ? (
        <form onSubmit={handleCallSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={callName}
              onChange={(e) => setCallName(e.target.value)}
              placeholder="Seu nome completo"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              value={callHandle}
              onChange={(e) => setCallHandle(e.target.value)}
              placeholder="Instagram (@seuuser)"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              required
              value={callPhone}
              onChange={(e) => setCallPhone(e.target.value)}
              placeholder="WhatsApp com DDD"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              required
              type="email"
              value={callEmail}
              onChange={(e) => setCallEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <textarea
            rows={3}
            value={callNotes}
            onChange={(e) => setCallNotes(e.target.value)}
            placeholder="Sobre qual desafio do seu negócio você quer conversar?"
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Enviar inscrição para triagem
          </button>
          {callFeedback && (
            <p className="text-center text-sm text-emerald-400">{callFeedback}</p>
          )}
        </form>
      ) : (
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <select
              value={inviteType}
              onChange={(e) => setInviteType(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="palestra">Palestra</option>
              <option value="parceria">Parceria / Publi</option>
              <option value="imprensa">Imprensa / Podcast</option>
              <option value="mentoria">Mentoria</option>
            </select>
            <input
              required
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              placeholder="Empresa ou evento organizador"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Nome do responsável"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Tema ou proposta"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <input
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Orçamento previsto (opcional)"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Enviar convite para avaliação
          </button>
          {inviteFeedback && (
            <p className="text-center text-sm text-emerald-400">
              {inviteFeedback}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
