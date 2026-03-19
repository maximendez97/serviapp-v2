export const APP_NAME = 'ServiAPP';

export const PLATFORM_FEE_PERCENT = 0.10;

export const SEARCH_RADIUS_KM = 6;

export const BAYESIAN_PRIOR_MEAN = 3.5;
export const BAYESIAN_PRIOR_COUNT = 5;

export const CATEGORIES_ICONS: Record<string, string> = {
  plumbing: 'construct',
  electrical: 'flash',
  cleaning: 'sparkles',
  painting: 'color-palette',
  carpentry: 'hammer',
  gardening: 'leaf',
  moving: 'car',
  tech_support: 'laptop',
  beauty: 'cut',
  health: 'heart',
  tutoring: 'school',
  pet_care: 'paw',
  cooking: 'restaurant',
  other: 'ellipsis-horizontal',
};

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  accepted: 'Aceptado',
  in_progress: 'En Progreso',
  completed: 'Completado',
  cancelled: 'Cancelado',
  disputed: 'En Disputa',
};

export const TRANSACTION_STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  held: 'Retenido (Escrow)',
  released: 'Liberado',
  refunded: 'Reembolsado',
  disputed: 'En Disputa',
};
