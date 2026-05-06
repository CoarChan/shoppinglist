import { useEffect, useState } from "react";
import {
  createItem,
  deleteItem,
  getItems,
  updateItemBought,
} from "./api/itemsApi";

import { AddItemForm } from "./components/AddItemForm";
import { ShoppingItemRow } from "./components/ShoppingItemRow";
import type { ShoppingItem } from "./types/shoppingItem";

import "./App.css";

function App() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const openItemsCount = items.filter((item) => !item.bought).length;
  const boughtItemsCount = items.length - openItemsCount;

  useEffect(() => {
    async function loadItems() {
      try {
        const loadedItems = await getItems();
        setItems(loadedItems);
      } catch {
        setErrorMessage("Die Einkaufsliste konnte nicht geladen werden.");
      } finally {
        setIsLoading(false);
      }
    }

    loadItems();
  }, []);

  async function handleAddItem(name: string) {
    try {
      const createdItem = await createItem(name);
      setItems((currentItems) => [createdItem, ...currentItems]);
      setErrorMessage(null);
    } catch {
      setErrorMessage("Der Eintrag konnte nicht hinzugefügt werden.");
    }
  }

  async function handleToggleItem(id: string, bought: boolean) {
    try {
      const updatedItem = await updateItemBought(id, bought);

      setItems((currentItems) =>
        currentItems.map((item) => (item._id === id ? updatedItem : item)),
      );

      setErrorMessage(null);
    } catch {
      setErrorMessage("Der Eintrag konnte nicht aktualisiert werden.");
    }
  }

  async function handleDeleteItem(id: string) {
    try {
      await deleteItem(id);

      setItems((currentItems) =>
        currentItems.filter((item) => item._id !== id),
      );

      setErrorMessage(null);
    } catch {
      setErrorMessage("Der Eintrag konnte nicht gelöscht werden.");
    }
  }

  const sortedItems = [...items].sort((a, b) => {
    if (a.bought === b.bought) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }

    return a.bought ? 1 : -1;
  });

  return (
    <main className="app">
      <section className="shopping-card">
        <header className="shopping-header">
          <div>
            <p className="eyebrow">Einkaufsliste</p>
            <h1>Was brauchen wir?</h1>
          </div>
          <p className="counter">
            {openItemsCount} offen · {boughtItemsCount} gekauft
          </p>
        </header>

        <AddItemForm onAddItem={handleAddItem} />

        {isLoading && <p className="info-text">Liste wird geladen...</p>}

        {errorMessage && <p className="error-text">{errorMessage}</p>}

        {!isLoading && !errorMessage && items.length === 0 && (
          <p className="info-text">Noch keine Einträge vorhanden.</p>
        )}

        {!isLoading && !errorMessage && items.length > 0 && (
          <ul className="shopping-list">
            {sortedItems.map((item) => (
              <ShoppingItemRow
                key={item._id}
                item={item}
                onToggleItem={handleToggleItem}
                onDeleteItem={handleDeleteItem}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
