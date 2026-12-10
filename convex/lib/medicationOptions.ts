// Shared by the Convex functions and the client so labels and allowed values stay in sync.

export const MEDICATION_ROUTES = [
  'Oral',
  'Intravenosa',
  'Intramuscular',
  'Subcutânea',
  'Sublingual',
  'Inalatória',
  'Tópica',
  'Retal',
] as const;

export const PHARMACEUTICAL_FORMS = [
  'Comprimido',
  'Cápsula',
  'Injetável',
  'Solução oral',
  'Suspensão oral',
  'Gotas',
  'Xarope',
  'Pomada / creme',
  'Spray / aerossol',
  'Supositório',
  'Adesivo',
  'Pó para reconstituição',
] as const;

export type Urgency = 'urgente' | 'prioritario' | 'rotina';

export const URGENCY_RANK: Record<Urgency, number> = {
  urgente: 0,
  prioritario: 1,
  rotina: 2,
};

export const URGENCY_LABEL: Record<Urgency, string> = {
  urgente: 'Urgente',
  prioritario: 'Prioritário',
  rotina: 'Rotina',
};

export type RequestStatus =
  | 'solicitado'
  | 'em_separacao'
  | 'enviado'
  | 'recebido'
  | 'recusado'
  | 'cancelado';

export const STATUS_LABEL: Record<RequestStatus, string> = {
  solicitado: 'Solicitado',
  em_separacao: 'Em preparação',
  enviado: 'Enviado',
  recebido: 'Recebido',
  recusado: 'Rejeitado',
  cancelado: 'Cancelado',
};

export const REFUSAL_REASONS = [
  'Medicamento em falta',
  'Dose fora do padrão',
  'Via de administração incorreta',
  'Solicitação incompleta',
  'Receita inadequada',
] as const;

/** Why a medication is marked "Urgente" (required, so not everything ends up urgent). */
export const URGENCY_REASONS = [
  'Paciente instável / piora do quadro',
  'Dor intensa',
  'Parada ou emergência',
  'Início imediato prescrito pelo médico',
] as const;

/** Extra choice that asks for a short text instead of a listed reason. */
export const URGENCY_OTHER_REASON = 'Outro';

export const DELIVERY_ERROR_REASONS = [
  'Medicamento errado',
  'Dose ou concentração errada',
  'Quantidade errada',
  'Medicamento danificado ou vencido',
  'Não chegou ao leito',
] as const;

/** Device ids are random UUIDs generated in the browser. */
export const MAX_DEVICE_ID_LENGTH = 64;

export function isFinishedStatus(status: RequestStatus) {
  return status === 'recebido' || status === 'recusado' || status === 'cancelado';
}
