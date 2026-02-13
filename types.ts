
export enum GrapeVariety {
  CASTELAO = 'Castelão',
  MOSCATEL = 'Moscatel de Setúbal',
  FERNAO_PIRES = 'Fernão Pires',
  ARAGONEZ = 'Aragonez',
  SYRAH = 'Syrah',
  TOURIGA_NACIONAL = 'Touriga Nacional'
}

export interface ReceptionEntry {
  id: string;
  growerName: string;
  growerId: string;
  variety: GrapeVariety;
  weightKg: number;
  baumeDegree: number;
  phValue: number;
  status: 'PENDENTE' | 'PROCESSADO' | 'REJEITADO';
  timestamp: Date;
  imageUrl?: string;
  aiAnalysis?: string;
}

export type AppView = 'DASHBOARD' | 'NEW_ENTRY' | 'HISTORY' | 'AI_ASSISTANT';
