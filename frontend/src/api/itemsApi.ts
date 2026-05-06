import type { ShoppingItem } from "../types/shoppingItem";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error("API request failed.");
  }

  return response.json() as Promise<T>;
}

export async function getItems(): Promise<ShoppingItem[]> {
  const response = await fetch(`${API_URL}/items`);

  return handleResponse<ShoppingItem[]>(response);
}

export async function createItem(name: string): Promise<ShoppingItem> {
  const response = await fetch(`${API_URL}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  return handleResponse<ShoppingItem>(response);
}

export async function updateItemBought(
  id: string,
  bought: boolean
): Promise<ShoppingItem> {
  const response = await fetch(`${API_URL}/items/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ bought }),
  });

  return handleResponse<ShoppingItem>(response);
}

export async function deleteItem(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/items/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete item.");
  }
}