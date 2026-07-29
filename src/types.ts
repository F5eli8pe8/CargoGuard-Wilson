/**
 * CargoGuard AI - TypeScript Interfaces
 */

export interface ItemManifesto {
  item_nr: number;
  descricao: string;
  quantidade_manifesto: number;
  quantidade_base: number;
  peso_manifesto: number;
  peso_base: number;
  conteiner_manifesto: string;
  conteiner_base: string;
  status: 'OK' | 'DIVERGÊNCIA' | 'NÃO CADASTRADO' | string;
}

export interface WebhookResponse {
  bl: string;
  itens: ItemManifesto[];
}

export type ProcessingStep = 
  | 'idle'
  | 'received'
  | 'extracting'
  | 'comparing'
  | 'generating'
  | 'completed'
  | 'error';

export interface AuditRecord {
  id: string;
  blNumber: string;
  fileName: string;
  timestamp: string;
  totalItems: number;
  okItems: number;
  divergentItems: number;
  unregisteredItems: number;
  status: 'APROVADO' | 'DIVERGÊNCIAS';
  data: WebhookResponse;
}

export type FilterOption = 'ALL' | 'DIVERGÊNCIA' | 'NÃO CADASTRADO' | 'OK';
