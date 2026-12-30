import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { useSetCustomerActive } from "../hooks/useCustomers";
import type { Customer } from "../types";

export function CustomerStatusDialog({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  const setActive = useSetCustomerActive();
  const activate = customer.status !== "ACTIVE";
  const action = activate ? "Activate" : "Deactivate";

  return (
    <Modal title={`${action} ${customer.name}?`} busy={setActive.isPending} onClose={onClose}>
      {setActive.error && <p role="alert" className="mb-3 text-sm text-red-700">{setActive.error.message}</p>}
      <Button
        className="w-full"
        disabled={setActive.isPending}
        onClick={() => setActive.mutate({ id: customer.id, active: activate }, { onSuccess: onClose })}
      >
        {action}
      </Button>
    </Modal>
  );
}