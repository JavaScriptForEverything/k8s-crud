import { FormEvent, useState } from "react";
import { createItemSchema } from "./schema";
import { useItemsStore } from "./store";

export default function App() {
  const { items, loading, error, addItem, toggleItem, removeItem } =
    useItemsStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = createItemSchema.safeParse({
      title,
      description: description || undefined,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setFormError(null);
    await addItem(parsed.data);
    setTitle("");
    setDescription("");
  }

  return (
    <main style={{ maxWidth: 640, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Simple CRUD</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.5rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="Item title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Item</button>
        {formError && <p style={{ color: "crimson" }}>{formError}</p>}
      </form>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {items.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                border: "1px solid #ddd",
                padding: "0.75rem",
                borderRadius: 6,
              }}
            >
              <div>
                <label style={{ cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => void toggleItem(item)}
                  />{" "}
                  <strong style={{ textDecoration: item.completed ? "line-through" : "none" }}>
                    {item.title}
                  </strong>
                </label>
                {item.description && (
                  <div style={{ fontSize: "0.9rem", color: "#555" }}>
                    {item.description}
                  </div>
                )}
              </div>
              <button type="button" onClick={() => void removeItem(item.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
