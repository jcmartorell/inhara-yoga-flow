import { useState } from "react";
import { useAdmin } from "./AdminProvider";
import { useContent } from "./ContentProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Settings, LogOut, Edit, Save } from "lucide-react";

export function AdminLogin() {
  const { isAdmin, isEditing, login, logout, toggleEditing } = useAdmin();
  const { saveContent } = useContent();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleLogin = async () => {
    setError("");
    const success = await login(password);
    if (success) {
      setPassword("");
      setOpen(false);
    } else {
      setError("Contraseña incorrecta");
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveContent();
      toggleEditing();
    } finally {
      setSaving(false);
    }
  };

  if (isAdmin) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex gap-2">
        {isEditing ? (
          <Button
            size="icon"
            onClick={handleSave}
            className="shadow-lg"
            disabled={saving}
            data-testid="button-save-content"
          >
            <Save className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            variant="outline"
            onClick={toggleEditing}
            className="shadow-lg"
            data-testid="button-toggle-edit"
          >
            <Edit className="h-4 w-4" />
          </Button>
        )}
        <Button
          size="icon"
          variant="outline"
          onClick={logout}
          className="shadow-lg"
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <>
      <Button
        size="icon"
        variant="secondary"
        className="fixed bottom-4 right-4 z-50 shadow-lg"
        onClick={() => setOpen(true)}
        data-testid="button-admin-login"
      >
        <Settings className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Acceso Administrador</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              data-testid="input-admin-password"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button onClick={handleLogin} className="w-full" data-testid="button-submit-login">
              Iniciar Sesión
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
