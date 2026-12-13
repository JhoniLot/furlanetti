"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HubDatabase, InviteDecision } from "@/lib/types";

export default function RafaelMobilePage() {
  const [db, setDb] = useState<HubDatabase | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  async function load() {
    const res = await fetch("/api/hub", { cache: "no-store" });
    setDb(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function decide(id: string, decision: InviteDecision) {
    await fetch("/api/hub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_invite",
        payload: {
          id,
          decision,
          decisionNote: notes[id] || "",
          nextStep:
            decision === "aprovar"
              ? "Caio confirmar logística e contrato"
              : decision === "recusar"
              ? "Caio enviar retorno cordial"
              : "Caio abrir negociação de valores/data",
        },
      }),
    });
    await load();
  }

  if (!db) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        Carregando decisões...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-white">
              Decisões do Rafael
            </h1>
            <p className="text-xs text-slate-400">
              Visão rápida para celular
            </p>
          </div>
          <Link
            href="/hub"
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-200"
          >
            Hub Completo
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-4 p-4">
        {db.invites.map((inv) => (
          <div
            key={inv.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="rounded bg-sky-500/15 px-2 py-0.5 text-xs font-medium uppercase text-sky-300">
                {inv.type}
              </span>
              <span className="text-xs text-slate-400">
                Prazo: {inv.decisionDeadline || "Hoje"}
              </span>
            </div>

            <h2 className="mt-2 text-lg font-bold text-white">
              {inv.organizer}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{inv.topic}</p>

            <div className="mt-3 space-y-1 rounded-xl bg-slate-950/70 p-3 text-xs text-slate-400">
              <p>
                <strong className="text-slate-200">Data:</strong>{" "}
                {inv.eventDate || "A definir"}
              </p>
              <p>
                <strong className="text-slate-200">Público:</strong>{" "}
                {inv.audience || "Não informado"}
              </p>
              <p>
                <strong className="text-slate-200">Orçamento:</strong>{" "}
                {inv.budget}
              </p>
              <p>
                <strong className="text-slate-200">Agenda:</strong>{" "}
                {inv.agendaChecked ? "Verificada pela coordenação" : "Pendente"}
              </p>
            </div>

            <input
              value={notes[inv.id] ?? inv.decisionNote}
              onChange={(e) =>
                setNotes({ ...notes, [inv.id]: e.target.value })
              }
              placeholder="Adicionar observação para o Caio..."
              className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500"
            />

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                onClick={() => decide(inv.id, "aprovar")}
                className={`rounded-lg py-2.5 text-xs font-semibold transition ${
                  inv.decision === "aprovar"
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                }`}
              >
                Aprovar
              </button>
              <button
                onClick={() => decide(inv.id, "negociar")}
                className={`rounded-lg py-2.5 text-xs font-semibold transition ${
                  inv.decision === "negociar"
                    ? "bg-amber-500 text-slate-950"
                    : "bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                }`}
              >
                Negociar
              </button>
              <button
                onClick={() => decide(inv.id, "recusar")}
                className={`rounded-lg py-2.5 text-xs font-semibold transition ${
                  inv.decision === "recusar"
                    ? "bg-rose-500 text-white"
                    : "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                }`}
              >
                Recusar
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
