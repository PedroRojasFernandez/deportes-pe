import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, Pencil, Plus, Search } from "lucide-react";
import Link from "next/link";
import { formatPrice, formatDate } from "@/lib/utils";

export default async function PedidosPage() {
  const pedidos = await prisma.order.findMany({
    include: {
      user: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<
      string,
      {
        label: string;
        variant: "default" | "secondary" | "destructive" | "outline";
      }
    > = {
      PENDING: { label: "Pendiente", variant: "secondary" },
      PROCESSING: { label: "En producción", variant: "default" },
      COMPLETED: { label: "Terminado", variant: "default" },
      SHIPPED: { label: "Enviado", variant: "default" },
      DELIVERED: { label: "Entregado", variant: "outline" },
      CANCELLED: { label: "Cancelado", variant: "destructive" },
    };

    const config = variants[status] || { label: status, variant: "secondary" };

    return (
      <Badge
        variant={config.variant}
        className={
          status === "PENDING"
            ? "bg-yellow-100 text-yellow-800"
            : status === "DELIVERED"
            ? "bg-green-100 text-green-800"
            : status === "CANCELLED"
            ? "bg-red-100 text-red-800"
            : ""
        }
      >
        {config.label}
      </Badge>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Pedidos</h1>
        <Link href="/admin/pedidos/nuevo">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Pedido
          </Button>
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input placeholder="Buscar pedidos..." className="pl-10" />
        </div>
        <Input type="date" placeholder="Fecha de entrega" className="w-48" />
        <Select defaultValue="todos">
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Estado: Todos</SelectItem>
            <SelectItem value="PENDING">Pendiente</SelectItem>
            <SelectItem value="PROCESSING">En producción</SelectItem>
            <SelectItem value="COMPLETED">Terminado</SelectItem>
            <SelectItem value="SHIPPED">Enviado</SelectItem>
            <SelectItem value="DELIVERED">Entregado</SelectItem>
            <SelectItem value="CANCELLED">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID PEDIDO</TableHead>
              <TableHead>CLIENTE</TableHead>
              <TableHead>FECHA ENTREGA</TableHead>
              <TableHead>TOTAL</TableHead>
              <TableHead>ESTADO</TableHead>
              <TableHead className="text-right">ACCIONES</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pedidos.map((pedido) => (
              <TableRow key={pedido.id}>
                <TableCell>
                  <Link
                    href={`/admin/pedidos/${pedido.id}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    {pedido.orderNumber}
                  </Link>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{pedido.user.name}</p>
                    <p className="text-sm text-gray-500">{pedido.user.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  {pedido.estimatedDelivery
                    ? formatDate(pedido.estimatedDelivery)
                    : "-"}
                </TableCell>
                <TableCell className="font-medium">
                  {formatPrice(Number(pedido.total))}
                </TableCell>
                <TableCell>{getStatusBadge(pedido.status)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/pedidos/${pedido.id}`}>
                      <Button variant="ghost" size="icon">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon">
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {pedidos.length > 0 && (
          <div className="flex items-center justify-between px-6 py-4 border-t">
            <p className="text-sm text-gray-500">
              Mostrando 1-{pedidos.length} de {pedidos.length} resultados
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="default" size="sm">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Siguiente
              </Button>
            </div>
          </div>
        )}
      </div>

      {pedidos.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-lg border">
          No hay pedidos registrados
        </div>
      )}
    </div>
  );
}
