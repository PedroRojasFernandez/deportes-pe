"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function EditClienteForm({ cliente }: { cliente: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(cliente.role);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/users/${cliente.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      if (res.ok) {
        alert("Rol actualizado correctamente");
        router.push("/admin/clientes");
        router.refresh();
      } else {
        alert("Error al actualizar el rol");
      }
    } catch (error) {
      console.error(error);
      alert("Error al actualizar el rol");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg border space-y-6"
    >
      <div>
        <Label>Nombre</Label>
        <Input value={cliente.name || ""} disabled />
      </div>

      <div>
        <Label>Email</Label>
        <Input value={cliente.email} disabled />
      </div>

      <div>
        <Label>Rol</Label>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="CUSTOMER">Cliente</SelectItem>
            <SelectItem value="ADMIN">Administrador</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Guardar Cambios"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
