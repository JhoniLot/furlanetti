import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import {
  CallRegistration,
  CommercialDeal,
  HomeConfig,
  OpportunityInvite,
  ProductionItem,
} from "@/lib/types";

export async function GET() {
  const db = readDb();
  return NextResponse.json(db);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = readDb();
  const { action, payload } = body;

  if (action === "update_home") {
    db.homeConfig = {
      ...(payload as HomeConfig),
      updatedAt: new Date().toISOString(),
    };
    writeDb(db);
    return NextResponse.json({ ok: true, homeConfig: db.homeConfig });
  }

  if (action === "create_call") {
    const newCall: CallRegistration = {
      id: `LIG-${Math.floor(100 + Math.random() * 900)}`,
      name: payload.name || "Sem nome",
      handle: payload.handle || "",
      phone: payload.phone || "",
      email: payload.email || "",
      source: payload.source || "site",
      originCampaign: payload.originCampaign || "ORGANICO",
      status: "inscrito",
      scheduledAt: payload.scheduledAt || "",
      authorizationStatus: "pendente",
      authorizationLink: "",
      episodeId: "",
      clipId: "",
      pendingAction: "Fazer triagem e confirmar horário",
      notes: payload.notes || "",
      createdAt: new Date().toISOString(),
    };
    db.calls.unshift(newCall);
    writeDb(db);
    return NextResponse.json({ ok: true, item: newCall });
  }

  if (action === "update_call") {
    db.calls = db.calls.map((c) =>
      c.id === payload.id ? { ...c, ...payload } : c
    );
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "create_invite") {
    const newInvite: OpportunityInvite = {
      id: `CONV-${Math.floor(200 + Math.random() * 800)}`,
      type: payload.type || "palestra",
      organizer: payload.organizer || "Organizador",
      contactName: payload.contactName || "",
      channel: payload.channel || "site",
      eventDate: payload.eventDate || "",
      topic: payload.topic || "",
      audience: payload.audience || "",
      budget: payload.budget || "A definir",
      missingInfo: payload.missingInfo || "",
      agendaChecked: Boolean(payload.agendaChecked),
      decision: "pendente",
      decisionNote: "",
      decisionDeadline: payload.decisionDeadline || "",
      decidedAt: null,
      nextStep: "Aguardando decisão do Rafael",
      createdAt: new Date().toISOString(),
    };
    db.invites.unshift(newInvite);
    writeDb(db);
    return NextResponse.json({ ok: true, item: newInvite });
  }

  if (action === "update_invite") {
    db.invites = db.invites.map((inv) =>
      inv.id === payload.id
        ? {
            ...inv,
            ...payload,
            decidedAt:
              payload.decision && payload.decision !== "pendente"
                ? inv.decidedAt || new Date().toISOString()
                : inv.decidedAt,
          }
        : inv
    );
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "create_production") {
    const datePart = payload.date || new Date().toISOString().slice(0, 10);
    const front = payload.front || "Ligacoes";
    const slug = (payload.title || "Projeto")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .slice(0, 24);
    const newProd: ProductionItem = {
      id: `PROD-${Math.floor(300 + Math.random() * 700)}`,
      title: payload.title || "Nova produção",
      front,
      date: datePart,
      responsible: payload.responsible || "Coordenação",
      deadline: payload.deadline || datePart,
      status: "briefing",
      driveFolderPath: `Drive/2026/${front}/${datePart}_${slug}`,
      authorizationOk: Boolean(payload.authorizationOk),
      publishedLink: "",
      channel: payload.channel || "Instagram",
      createdAt: new Date().toISOString(),
    };
    db.productions.unshift(newProd);
    writeDb(db);
    return NextResponse.json({ ok: true, item: newProd });
  }

  if (action === "update_production") {
    db.productions = db.productions.map((p) =>
      p.id === payload.id ? { ...p, ...payload } : p
    );
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  if (action === "create_deal") {
    const newDeal: CommercialDeal = {
      id: `COM-${Math.floor(400 + Math.random() * 599)}`,
      client: payload.client || "Novo cliente",
      origin: payload.origin || "Site Público",
      type: payload.type || "parceria",
      value: Number(payload.value) || 0,
      stage: "proposta",
      responsible: payload.responsible || "Caio",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    db.commercialDeals.unshift(newDeal);
    writeDb(db);
    return NextResponse.json({ ok: true, item: newDeal });
  }

  if (action === "update_deal") {
    db.commercialDeals = db.commercialDeals.map((d) =>
      d.id === payload.id
        ? { ...d, ...payload, updatedAt: new Date().toISOString().slice(0, 10) }
        : d
    );
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Ação inválida" }, { status: 400 });
}
