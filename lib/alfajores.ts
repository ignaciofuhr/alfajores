export type QuantityKind = 'alfajores' | 'tapas';

const BOX_SIZE = 6;

export function extractQuantity(value: string): number | null {
  const normalized = value.replace(',', '.');
  const match = normalized.match(/\d+(?:\.\d+)?/);
  if (!match) return null;
  const quantity = Number(match[0]);
  return Number.isFinite(quantity) ? quantity : null;
}

export function inferQuantityKind(value: string): QuantityKind {
  return /tapas?/i.test(value) ? 'tapas' : 'alfajores';
}

export function estimateAlfajores(value: string): number | null {
  const quantity = extractQuantity(value);
  if (quantity === null) return null;
  return inferQuantityKind(value) === 'tapas' ? Math.floor(quantity / 2) : Math.floor(quantity);
}

export function estimateBoxesFromAlfajores(alfajores: number | null): number | null {
  if (alfajores === null) return null;
  return Math.ceil(alfajores / BOX_SIZE);
}

export function estimateBoxes(value: string): number | null {
  return estimateBoxesFromAlfajores(estimateAlfajores(value));
}

export function formatProductionEstimate(value: string): string {
  const alfajores = estimateAlfajores(value);
  const boxes = estimateBoxesFromAlfajores(alfajores);
  if (alfajores === null || boxes === null) return 'No se pudo estimar cajas';
  return `${alfajores} alfajores estimados · ${boxes} cajas de ${BOX_SIZE}`;
}
