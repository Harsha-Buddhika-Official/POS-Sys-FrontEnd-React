import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { useSetProductActive } from "../hooks/useAdminProducts";
import type { AdminProduct } from "../types";

export function StatusDialog({ product, onClose }: { product: AdminProduct; onClose: () => void }) {
  const setActive = useSetProductActive();
  const activate = product.status !== "ACTIVE";
  const action = activate ? "Activate" : "Deactivate";

  return (
    <Modal title={`${action} ${product.name}?`} busy={setActive.isPending} onClose={onClose}>
      {setActive.error && <p role="alert" className="mb-3 text-sm text-red-700">{setActive.error.message}</p>}
      <Button
        className="w-full"
        disabled={setActive.isPending}
        onClick={() => setActive.mutate({ id: product.id, active: activate }, { onSuccess: onClose })}
      >
        {action}
      </Button>
    </Modal>
  );
}