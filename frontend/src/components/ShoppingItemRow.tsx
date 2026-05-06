import type { ShoppingItem } from "../types/shoppingItem";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onToggleItem: (id: string, bought: boolean) => Promise<void>;
  onDeleteItem: (id: string) => Promise<void>;
}

export function ShoppingItemRow({
  item,
  onToggleItem,
  onDeleteItem,
}: ShoppingItemRowProps) {
  return (
    <li className={item.bought ? "shopping-list-item is-bought" : "shopping-list-item"}>
      <label className="item-checkbox-label">
        <input
          type="checkbox"
          checked={item.bought}
          onChange={(event) => onToggleItem(item._id, event.target.checked)}
        />

        <span className={item.bought ? "item-name bought" : "item-name"}>
          {item.name}
        </span>
      </label>

      <button
        className="delete-button"
        type="button"
        onClick={() => onDeleteItem(item._id)}
        aria-label={`${item.name} löschen`}
      >
        Löschen
      </button>
    </li>
  );
}