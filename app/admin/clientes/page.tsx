import { prisma } from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Pencil } from "lucide-react";
import Link from "next/link";

export default async function ClientesPage() {
  const clientes = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Clientes</h1>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Teléfono</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Fecha Registro</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clientes.map((cliente) => (
              <TableRow key={cliente.id}>
                <TableCell className="font-medium">
                  {cliente.name || "Sin nombre"}
                </TableCell>
                <TableCell>{cliente.email}</TableCell>
                <TableCell>{cliente.phone || "-"}</TableCell>
                <TableCell>
                  <Badge
                    variant={cliente.role === "ADMIN" ? "default" : "secondary"}
                  >
                    {cliente.role === "ADMIN" ? "Administrador" : "Cliente"}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(cliente.createdAt)}</TableCell>
                <TableCell className="text-right">
                  <Link href={`/admin/clientes/${cliente.id}/editar`}>
                    <Button variant="ghost" size="icon">
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {clientes.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-lg border">
          No hay clientes registrados
        </div>
      )}
    </div>
  );
}
