"use client";

import { useState } from "react";

type Item = {
  id: number;
  name: string;
};

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");

  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  const addItem = async () => {
    if (!name) return;

    await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    setName("");
    fetchItems();
  };

  const updateItem = async (id: number) => {
    await fetch("/api/items", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        name: "Updated Item",
      }),
    });

    fetchItems();
  };

  const deleteItem = async (id: number) => {
    await fetch("/api/items", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchItems();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl">CRUD Operations</h1>

      <div className="space-x-2">
        <input
          className="border p-1"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="border px-2" onClick={addItem}>
          Add
        </button>
        <button className="border px-2" onClick={fetchItems}>
          Fetch
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="space-x-2">
            <span>{item.name}</span>
            <button
              className="border px-2"
              onClick={() => updateItem(item.id)}
            >
              Update
            </button>
            <button
              className="border px-2"
              onClick={() => deleteItem(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
