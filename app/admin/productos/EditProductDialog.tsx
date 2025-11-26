"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Pencil } from "lucide-react";

type EditProductDialogProps = {
  product: any;
  onUpdated: () => void;
};

export function EditProductDialog({
  product,
  onUpdated,
}: EditProductDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);

    const res = await fetch(`/admin/productos/api/update/${product.id}`, {
      method: "PUT",
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      setOpen(false);
      onUpdated();
    } else {
      alert("Error al actualizar producto");
    }
  }

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
        <Pencil className="w-4 h-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white shadow-xl border rounded-xl">
          <DialogHeader>
            <DialogTitle>Editar Producto</DialogTitle>
          </DialogHeader>

          <form action={handleSubmit} className="space-y-4">
            <Input name="name" defaultValue={product.name} required />

            <Textarea
              name="description"
              defaultValue={product.description ?? ""}
            />

            <Input name="sku" defaultValue={product.sku} required />

            <Input
              name="price"
              type="number"
              step="0.01"
              defaultValue={product.price}
              required
            />

            <Input name="imageUrl" defaultValue={product.imageUrl} required />

            <Input name="sourceUrl" defaultValue={product.sourceUrl ?? ""} />

            <Input
              name="stock"
              type="number"
              defaultValue={product.stock}
              required
            />

            <Select name="status" defaultValue={product.status}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DRAFT">Borrador</SelectItem>
                <SelectItem value="PUBLISHED">Publicado</SelectItem>
                <SelectItem value="ARCHIVED">Archivado</SelectItem>
              </SelectContent>
            </Select>

            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
