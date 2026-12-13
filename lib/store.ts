import fs from "fs";
import path from "path";
import { HubDatabase } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "hub-db.json");

const INITIAL_DB: HubDatabase = {
  homeConfig: {
    badge: "Programa de Ligações • Turma Aberta",
    headline: "Converse ao vivo com Rafael Furlanetti sobre negócios e posicionamento.",
    subheadline:
      "Inscreva-se para participar das ligações gravadas, acompanhar os bastidores ou enviar um convite para palestras e parcerias.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    ctaLabel: "Quero participar da ligação",
    ctaHref: "/#inscricao",
    updatedAt: "2026-12-13T18:00:00.000Z",
  },
  calls: [
    {
      id: "LIG-104",
      name: "Mariana Costa",
      handle: "@marianacosta.arq",
      phone: "(11) 99812-4410",
      email: "mariana@estudioarq.com.br",
      source: "manychat",
      originCampaign: "IG_COMENTARIO_LIGACAO",
      status: "gravado",
      scheduledAt: "2026-12-14T15:00",
      authorizationStatus: "assinada",
      authorizationLink: "Drive/01_Briefing/Autorizacoes/LIG-104_Mariana.pdf",
      episodeId: "EP-042",
      clipId: "CORTE-042-A",
      pendingAction: "Aguardando revisão do corte pela produção",
      notes: "Também mandou direct confirmando disponibilidade.",
      createdAt: "2026-12-10T14:20:00.000Z",
    },
    {
      id: "LIG-105",
      name: "Lucas Ferreira",
      handle: "@lucasferreira.dev",
      phone: "(21) 99123-8801",
      email: "lucas@saasbuilder.io",
      source: "site",
      originCampaign: "SITE_HOME_CTA",
      status: "triagem",
      scheduledAt: "2026-12-16T10:30",
      authorizationStatus: "pendente",
      authorizationLink: "",
      episodeId: "EP-043",
      clipId: "",
      pendingAction: "Enviar termo de autorização antes da gravação",
      notes: "Caso forte sobre transição de agência para SaaS.",
      createdAt: "2026-12-12T09:15:00.000Z",
    },
  ],
  invites: [
    {
      id: "CONV-201",
      type: "palestra",
      organizer: "Summit Empreendedor Sul",
      contactName: "Camila Rocha",
      channel: "email",
      eventDate: "2027-02-18",
      topic: "Marca pessoal e operação de conteúdo em escala",
      audience: "800 empresários e gestores",
      budget: "R$ 18.000 + logística",
      missingInfo: "Confirmar horário exato do palco principal",
      agendaChecked: true,
      decision: "pendente",
      decisionNote: "",
      decisionDeadline: "2026-12-15",
      decidedAt: null,
      nextStep: "Aguardando decisão do Rafael pelo celular",
      createdAt: "2026-12-12T11:00:00.000Z",
    },
    {
      id: "CONV-202",
      type: "parceria",
      organizer: "Fintech Atlas",
      contactName: "Rodrigo Mendes",
      channel: "whatsapp",
      eventDate: "2027-01-20",
      topic: "Série patrocinada de 3 episódios no YouTube",
      audience: "PMEs e fundadores",
      budget: "R$ 25.000",
      missingInfo: "Escopo de entregas em Stories",
      agendaChecked: true,
      decision: "aprovar",
      decisionNote: "Faz sentido se mantivermos linha editorial independente.",
      decisionDeadline: "2026-12-13",
      decidedAt: "2026-12-13T14:30:00.000Z",
      nextStep: "Caio enviar proposta comercial com 3 episódios",
      createdAt: "2026-12-11T16:40:00.000Z",
    },
  ],
  productions: [
    {
      id: "PROD-301",
      title: "Ligação #42 — Precificação em Arquitetura",
      front: "Ligacoes",
      date: "2026-12-14",
      responsible: "Editor Dedicado",
      deadline: "2026-12-16",
      status: "revisao_humana",
      driveFolderPath: "Drive/2026/Ligacoes/2026-12-14_EP042_Mariana",
      authorizationOk: true,
      publishedLink: "",
      channel: "Instagram",
      createdAt: "2026-12-12T10:00:00.000Z",
    },
    {
      id: "PROD-302",
      title: "Corte — Por que sua equipe trava na aprovação",
      front: "Reels",
      date: "2026-12-13",
      responsible: "Produtora de Cortes",
      deadline: "2026-12-15",
      status: "em_edicao",
      driveFolderPath: "Drive/2026/Reels/2026-12-13_Aprovacao",
      authorizationOk: true,
      publishedLink: "",
      channel: "YouTube",
      createdAt: "2026-12-13T08:00:00.000Z",
    },
  ],
  channelMetrics: [
    {
      id: "CH-IG",
      channel: "Instagram",
      followers: 148200,
      growth30d: "+4.2%",
      reachOrViews: 920400,
      engagementRate: "3.8%",
      lastUpdated: "2026-12-13 18:00",
      sourceNote: "Instagram Insights (Oficial)",
    },
    {
      id: "CH-YT",
      channel: "YouTube",
      followers: 64500,
      growth30d: "+2.9%",
      reachOrViews: 310200,
      engagementRate: "5.1% CTR",
      lastUpdated: "2026-12-13 18:00",
      sourceNote: "YouTube Studio",
    },
    {
      id: "CH-LI",
      channel: "LinkedIn",
      followers: 38900,
      growth30d: "+6.1%",
      reachOrViews: 145000,
      engagementRate: "4.4%",
      lastUpdated: "2026-12-13 17:30",
      sourceNote: "Registro manual / Perfil",
    },
    {
      id: "CH-SB",
      channel: "SocialBlade",
      followers: 148200,
      growth30d: "+5.900 seg.",
      reachOrViews: 0,
      engagementRate: "Nota B+",
      lastUpdated: "2026-12-13 12:00",
      sourceNote: "Referência externa histórica",
    },
  ],
  commercialDeals: [
    {
      id: "COM-401",
      client: "Fintech Atlas",
      origin: "WhatsApp Coordenação",
      type: "parceria",
      value: 25000,
      stage: "proposta",
      responsible: "Caio",
      updatedAt: "2026-12-13",
    },
    {
      id: "COM-402",
      client: "Congresso Gestão 360",
      origin: "Site Público",
      type: "palestra",
      value: 18000,
      stage: "contrato",
      responsible: "Caio",
      updatedAt: "2026-12-12",
    },
  ],
  paidMedia: [
    {
      id: "ADS-01",
      name: "Captação Ligações — Reels Corte #38",
      platform: "Instagram",
      objective: "Inscrições ManyChat",
      investment: 1800,
      ctr: "2.4%",
      cpc: "R$ 0,85",
      registrations: 94,
    },
    {
      id: "ADS-02",
      name: "Distribuição Episódio Longo #40",
      platform: "YouTube",
      objective: "Visualizações + Inscritos",
      investment: 1200,
      ctr: "4.1%",
      cpc: "R$ 0,42",
      registrations: 31,
    },
  ],
  furlaNews: [
    {
      edition: "Edição #48 — Operação de Conteúdo",
      date: "2026-12-10",
      inviteClicks: 184,
      newMembers: 62,
      totalBase: 4890,
    },
  ],
};

export function readDb(): HubDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), "utf-8");
    return INITIAL_DB;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as HubDatabase;
}

export function writeDb(data: HubDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}
