export type UserRole = "coordenacao" | "editor" | "produtora" | "rafael";

export interface HomeConfig {
  badge: string;
  headline: string;
  subheadline: string;
  videoUrl: string;
  ctaLabel: string;
  ctaHref: string;
  updatedAt: string;
}

export type CallStatus =
  | "inscrito"
  | "triagem"
  | "agendado"
  | "gravado"
  | "edicao"
  | "publicado";

export type AuthorizationStatus = "pendente" | "enviada" | "assinada";

export interface CallRegistration {
  id: string;
  name: string;
  handle: string;
  phone: string;
  email: string;
  source: "manychat" | "site" | "direct";
  originCampaign: string;
  status: CallStatus;
  scheduledAt: string;
  authorizationStatus: AuthorizationStatus;
  authorizationLink: string;
  episodeId: string;
  clipId: string;
  pendingAction: string;
  notes: string;
  createdAt: string;
}

export type InviteType = "palestra" | "parceria" | "imprensa" | "mentoria";
export type InviteDecision = "pendente" | "aprovar" | "recusar" | "negociar";

export interface OpportunityInvite {
  id: string;
  type: InviteType;
  organizer: string;
  contactName: string;
  channel: "email" | "direct" | "whatsapp" | "site" | "linkedin";
  eventDate: string;
  topic: string;
  audience: string;
  budget: string;
  missingInfo: string;
  agendaChecked: boolean;
  decision: InviteDecision;
  decisionNote: string;
  decisionDeadline: string;
  decidedAt: string | null;
  nextStep: string;
  createdAt: string;
}

export type ProductionStatus =
  | "briefing"
  | "brutos_recebidos"
  | "em_edicao"
  | "revisao_humana"
  | "aprovado"
  | "publicado";

export interface ProductionItem {
  id: string;
  title: string;
  front: "Ligacoes" | "Podcast" | "Palestra" | "Reels";
  date: string;
  responsible: string;
  deadline: string;
  status: ProductionStatus;
  driveFolderPath: string;
  authorizationOk: boolean;
  publishedLink: string;
  channel: "Instagram" | "YouTube" | "TikTok" | "LinkedIn";
  createdAt: string;
}

export interface ChannelMetric {
  id: string;
  channel: "Instagram" | "YouTube" | "LinkedIn" | "TikTok" | "SocialBlade";
  followers: number;
  growth30d: string;
  reachOrViews: number;
  engagementRate: string;
  lastUpdated: string;
  sourceNote: string;
}

export type DealStage =
  | "proposta"
  | "aprovacao"
  | "contrato"
  | "entrega"
  | "pagamento"
  | "concluido";

export interface CommercialDeal {
  id: string;
  client: string;
  origin: string;
  type: InviteType;
  value: number;
  stage: DealStage;
  responsible: string;
  updatedAt: string;
}

export interface PaidMediaCampaign {
  id: string;
  name: string;
  platform: "Instagram" | "YouTube";
  objective: string;
  investment: number;
  ctr: string;
  cpc: string;
  registrations: number;
}

export interface FurlaNewsMetric {
  edition: string;
  date: string;
  inviteClicks: number;
  newMembers: number;
  totalBase: number;
}

export interface HubDatabase {
  homeConfig: HomeConfig;
  calls: CallRegistration[];
  invites: OpportunityInvite[];
  productions: ProductionItem[];
  channelMetrics: ChannelMetric[];
  commercialDeals: CommercialDeal[];
  paidMedia: PaidMediaCampaign[];
  furlaNews: FurlaNewsMetric[];
}
