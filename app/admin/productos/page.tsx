"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2 } from "lucide-react";
import { NewProductDialog } from "./NewProductDialog";
import { EditProductDialog } from "./EditProductDialog";

type Product = {
  id: string;
  name: string;
  description: string | null;
  sku: string;
  price: string;
  imageUrl: string;
  sourceUrl?: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  stock: number;
};

export default function ProductosPage() {
  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar producto?")) return;

    const res = await fetch(`/admin/productos/api/delete/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      loadProducts();
    } else {
      alert("Error al eliminar");
    }
  }

  const [productos, setProductos] = useState<Product[]>([]);

  async function loadProducts() {
    const res = await fetch("/admin/productos/api/list");
    const data = await res.json();
    setProductos(data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Productos</h1>

        <NewProductDialog onCreated={loadProducts} />
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {productos.map((producto) => (
              <TableRow key={producto.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img
                      src={producto.imageUrl}
                      alt={producto.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium">{producto.name}</p>
                      <p className="text-sm text-gray-500">
                        {producto.description?.substring(0, 50)}...
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell>{producto.sku}</TableCell>
                <TableCell>S/ {producto.price}</TableCell>
                <TableCell>{producto.stock}</TableCell>

                <TableCell>
                  <Badge
                    variant={
                      producto.status === "PUBLISHED"
                        ? "default"
                        : producto.status === "DRAFT"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {producto.status === "PUBLISHED"
                      ? "Publicado"
                      : producto.status === "DRAFT"
                      ? "Borrador"
                      : "Archivado"}
                  </Badge>
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <EditProductDialog
                      product={producto}
                      onUpdated={loadProducts}
                    />

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(producto.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {productos.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No hay productos. ¡Crea el primero!
        </div>
      )}
    </div>
  );
}
