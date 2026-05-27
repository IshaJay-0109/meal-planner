import type { Ingredient } from '../types';

const FILLER = /\s*(for\s+\w+|optional|to\s+taste|as\s+needed)\s*/gi;
const QTY_UNIT = /^(.+?)\s+(\d[\d./]*)\s*(g|kg|ml|l|cups?|tbsp|tsp|pcs?|heads?|bunches?|cloves?|pinch|handful)\s*$/i;

export function parseIngredient(raw: string): Ingredient {
  const cleaned = raw.trim().replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
  const m = cleaned.match(QTY_UNIT);
  if (m) return { raw, name: m[1].trim().toLowerCase(), qty: m[2], unit: m[3] };
  return { raw, name: cleaned.toLowerCase() };
}

export function normaliseIngredientName(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(FILLER, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\d[\d./]*\s*(g|kg|ml|l|cups?|tbsp|tsp|pcs?)\s*/gi, '')
    .trim();
}

export function ingredientSearchName(ing: Ingredient): string {
  return ing.name.replace(/[/\\|,]/g, ' ').replace(/\s+/g, ' ').trim();
}
