import PointOfSale from "@mui/icons-material/PointOfSale";
import { AuthLayout } from "../../../components/layout/AuthLayout";
import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
  return (
    <AuthLayout>
      <header className="mb-6 text-center sm:mb-8">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary-dark sm:size-16">
          <PointOfSale fontSize="large" />
        </div>
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">NexaCore POS</h1>
        <p className="mt-2 text-sm text-muted sm:text-base">Sign in to your terminal</p>
      </header>
      <LoginForm />
    </AuthLayout>
  );
}