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

export function NewProductDialog({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);

    const res = await fetch("/admin/productos/api/create", {
      method: "POST",
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      setOpen(false);
      onCreated();
    } else {
      alert("Error al crear producto");
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} className="px-5 font-medium">
        Nuevo Producto
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl p-6 bg-white border shadow-lg rounded-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold text-gray-800">
              Agregar Producto
            </DialogTitle>
          </DialogHeader>

          <form action={handleSubmit} className="space-y-5">
            {/* GRID 2 COLUMNAS */}
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="name"
                placeholder="Nombre del producto"
                required
                className="h-11"
              />

              <Input name="sku" placeholder="SKU" required className="h-11" />

              <Input
                name="price"
                type="number"
                step="0.01"
                placeholder="Precio"
                required
                className="h-11"
              />

              <Input
                name="stock"
                type="number"
                placeholder="Stock"
                required
                className="h-11"
              />
            </div>

            {/* DESCRIPCIÓN */}
            <Textarea
              name="description"
              placeholder="Descripción"
              className="min-h-[90px]"
            />

            {/* IMAGENES */}
            {/* IMAGEN */}
            <div>
              <label className="block mb-1 text-gray-700">
                Imagen del producto
              </label>
              <input
                type="file"
                name="image"
                accept="image/*"
                required
                className="w-full border border-gray-300 rounded-md h-11 px-3"
              />
            </div>

            <Input
              name="sourceUrl"
              placeholder="URL de Origen (opcional)"
              className="h-11"
            />

            {/* SELECT CON INPUT OCULTO */}
            <input type="hidden" name="status" id="status-hidden" />

            <div>
              <label className="block mb-1 text-gray-700">Estado</label>

              <Select
                name="status"
                onValueChange={(value) => {
                  const hidden = document.getElementById(
                    "status-hidden"
                  ) as HTMLInputElement;
                  hidden.value = value;
                }}
              >
                <SelectTrigger className="w-full bg-white border border-gray-300 rounded-md h-11 px-3 text-gray-800 shadow-sm">
                  <SelectValue placeholder="Seleccione estado" />
                </SelectTrigger>

                <SelectContent className="bg-white border border-gray-300 shadow-md rounded-md">
                  <SelectItem value="DRAFT">Borrador</SelectItem>
                  <SelectItem value="PUBLISHED">Publicado</SelectItem>
                  <SelectItem value="ARCHIVED">Archivado</SelectItem>
                </SelectContent>
              </Select>

              <input type="hidden" id="status-hidden" name="status" />
            </div>

            {/* FOOTER */}
            <DialogFooter>
              <Button
                type="submit"
                disabled={loading}
                className="px-6 h-11 font-semibold"
              >
                {loading ? "Guardando..." : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
