export const categories = {
  household: 'Déchets ménagers',
  plastic: 'Plastiques',
  bulky: 'Encombrants',
  green: 'Déchets verts',
  rubble: 'Gravats',
  hazardous: 'Déchets dangereux',
  electronic: 'Électroniques',
};

export const statuses = {
  submitted: { label: 'Envoyé', badge: 'bg-status-submitted text-white' },
  validated: { label: 'Validé', badge: 'bg-status-validated text-white' },
  scheduled: { label: 'Planifié', badge: 'bg-status-scheduled text-ink' },
  in_progress: { label: 'En cours', badge: 'bg-status-progress text-ink' },
  collected: { label: 'Collecté', badge: 'bg-status-collected text-white' },
  rejected: { label: 'Rejeté', badge: 'bg-status-rejected text-white' },
};

export const urgencies = {
  low: 'Faible',
  medium: 'Moyenne',
  high: 'Élevée',
};