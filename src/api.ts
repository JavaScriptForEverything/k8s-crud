import {
  CreateItemInput,
  Item,
  itemSchema,
  itemsSchema,
} from "./schema";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch(`${API_BASE}/items`);
  if (!res.ok) throw new Error(`Failed to load items (${res.status})`);
  return itemsSchema.parse(await res.json());
}

export async function createItemApi(input: CreateItemInput): Promise<Item> {
  const res = await fetch(`${API_BASE}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Failed to create item (${res.status})`);
  return itemSchema.parse(await res.json());
}

export async function updateItemApi(
  id: string,
  patch: Partial<Pick<Item, "title" | "description" | "completed">>
): Promise<Item> {
  const res = await fetch(`${API_BASE}/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error(`Failed to update item (${res.status})`);
  return itemSchema.parse(await res.json());
}

export async function deleteItemApi(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/items/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Failed to delete item (${res.status})`);
}
