import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { useAllCategories, useSaveCategory, useSetCategoryActive } from "../hooks/useCategories";

export function CategoryDialog({ onClose }: { onClose: () => void }) {
  const categories = useAllCategories();
  const save = useSaveCategory();
  const setActive = useSetCategoryActive();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const busy = save.isPending || setActive.isPending;
  const error = categories.error ?? save.error ?? setActive.error;

  const reset = () => {
    setEditingId(null);
    setName("");
  };

  return (
    <Modal title="Categories" busy={busy} onClose={onClose}>
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim() && !busy) {
            setActive.reset();
            save.mutate({ id: editingId, name }, { onSuccess: reset });
          }
        }}
      >
        <TextField label={editingId ? "Rename category" : "New category"} value={name} maxLength={100} onChange={(e) => setName(e.target.value)} />
        <Button type="submit" className="w-full" disabled={!name.trim() || busy}>
          {editingId ? "Save" : "Add"}
        </Button>
      </form>

      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error.message}</p>}

      <ul className="mt-4 divide-y divide-gray-100">
        {categories.data?.map((c) => (
          <li key={c.id} className="flex items-center gap-3 py-2">
            <span className={`flex-1 ${c.status === "ACTIVE" ? "text-ink" : "text-gray-400"}`}>{c.name}</span>
            <button type="button" className="text-sm font-semibold text-primary" onClick={() => { setEditingId(c.id); setName(c.name); }}>
              Rename
            </button>
            <button
              type="button"
              disabled={busy}
              className="text-sm text-muted underline"
              onClick={() => {
                save.reset();
                setActive.mutate({ id: c.id, active: c.status !== "ACTIVE" });
              }}
            >
              {c.status === "ACTIVE" ? "Deactivate" : "Activate"}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}