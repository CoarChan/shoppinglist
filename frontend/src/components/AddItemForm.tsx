import { useState } from "react";
import type { SyntheticEvent } from "react";

interface AddItemFormProps {
  onAddItem: (name: string) => Promise<void>;
}

export function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trimmedName = name.trim();
  const isSubmitDisabled = !trimmedName || isSubmitting;

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!trimmedName) {
      return;
    }

    try {
      setIsSubmitting(true);
      await onAddItem(trimmedName);
      setName("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="item-name">
        Produktname
      </label>

      <input
        id="item-name"
        type="text"
        value={name}
        maxLength={100}
        placeholder="z. B. Butter"
        onChange={(event) => setName(event.target.value)}
      />

      <button type="submit" disabled={isSubmitDisabled}>
        {isSubmitting ? "Wird hinzugefügt..." : "Hinzufügen"}
      </button>
    </form>
  );
}