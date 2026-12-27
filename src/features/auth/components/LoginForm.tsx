import ChevronRight from "@mui/icons-material/ChevronRight";
import LockOutlined from "@mui/icons-material/LockOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import VisibilityOffOutlined from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import { useState, type ComponentProps } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { useLogin, useSessionNotice } from "../hooks/useAuth";

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const login = useLogin();
  const notice = useSessionNotice();

  const message = login.error?.message ?? notice;
  const canSubmit =
    username.trim() !== "" && password !== "" && !login.isPending;

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    if (canSubmit) login.mutate({ username, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {message}
        </p>
      )}

      <TextField
        label="Username"
        icon={<PersonOutlined fontSize="small" />}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={50}
        autoFocus
      />

      <TextField
        label="Password"
        icon={<LockOutlined fontSize="small" />}
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        trailing={
          <button
            type="button"
            className="-mr-2 p-2"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <VisibilityOutlined fontSize="small" />
            ) : (
              <VisibilityOffOutlined fontSize="small" />
            )}
          </button>
        }
      />

      <div className="flex justify-center">
        <Button type="submit" disabled={!canSubmit} aria-label="Sign in">
          <ChevronRight fontSize="large" />
        </Button>
      </div>
    </form>
  );
}