import { useCallback, useEffect, useState } from "react";
import {
  createItemApi,
  deleteItemApi,
  fetchItems,
  updateItemApi,
} from "./api";
import { CreateItemInput, Item } from "./schema";

export function useItemsStore() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await fetchItems());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const addItem = useCallback(async (input: CreateItemInput) => {
    setError(null);
    const created = await createItemApi(input);
    setItems((prev) => [...prev, created]);
  }, []);

  const toggleItem = useCallback(async (item: Item) => {
    setError(null);
    const updated = await updateItemApi(item.id, { completed: !item.completed });
    setItems((prev) => prev.map((it) => (it.id === item.id ? updated : it)));
  }, []);

  const removeItem = useCallback(async (id: string) => {
    setError(null);
    await deleteItemApi(id);
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  return { items, loading, error, reload, addItem, toggleItem, removeItem };
}
