import express, { Request, Response } from "express";
import cors from "cors";
import { randomUUID } from "crypto";

interface Item {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
}

const app = express();
const PORT = Number(process.env.PORT) || 5000

app.use(cors());
app.use(express.json());

const items = new Map<string, Item>([
  [
    "1",
    {
      id: "1",
      title: "Configure k3s ingress",
      description: "Verify routing to simple-crud frontend and API",
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ],
]);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.get("/api/items", (_req: Request, res: Response) => {
  res.json(Array.from(items.values()));
});

app.post("/api/items", (req: Request, res: Response) => {
  const { title, description, completed } = req.body ?? {};
  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title is required" });
    return;
  }

  const item: Item = {
    id: randomUUID(),
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : undefined,
    completed: Boolean(completed),
    createdAt: new Date().toISOString(),
  };

  items.set(item.id, item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req: Request, res: Response) => {
  const existing = items.get(req.params.id);
  if (!existing) {
    res.status(404).json({ error: "item not found" });
    return;
  }

  const { title, description, completed } = req.body ?? {};
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    res.status(400).json({ error: "title cannot be empty" });
    return;
  }

  const updated: Item = {
    ...existing,
    title: typeof title === "string" ? title.trim() : existing.title,
    description:
      typeof description === "string" ? description.trim() : existing.description,
    completed: typeof completed === "boolean" ? completed : existing.completed,
  };

  items.set(updated.id, updated);
  res.json(updated);
});

app.delete("/api/items/:id", (req: Request, res: Response) => {
  if (!items.delete(req.params.id)) {
    res.status(404).json({ error: "item not found" });
    return;
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
