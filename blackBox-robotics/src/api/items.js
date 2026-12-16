// This local API layer keeps data access separate from React components.
// It uses the static archive data, so the project does not need an external API.
import items from '../data/items.js';

export function getItems() {
  return Promise.resolve(items);
}

export function getItemById(id) {
  const matchingItem = items.find((item) => item.id === Number(id));
  return Promise.resolve(matchingItem ?? null);
}