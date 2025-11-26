import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { ShoppingBag, Package, Users, BarChart3, UserCog } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-6">
          <Link href="/admin" className="text-2xl font-bold text-blue-600">
            Deportes.PE
          </Link>
        </div>

        <nav className="px-4 space-y-2">
          <Link
            href="/admin/pedidos"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Pedidos</span>
          </Link>

          <Link
            href="/admin/productos"
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg"
          >
            <Package className="w-5 h-5" />
            <span>Productos</span>
          </Link>

          <Link
            href="/admin/clientes"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <Users className="w-5 h-5" />
            <span>Clientes</span>
          </Link>

          {/* Nuevo apartado de Usuarios */}
          <Link
            href="/admin/usuarios"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <UserCog className="w-5 h-5" />
            <span>Usuarios</span>
          </Link>

          <Link
            href="/admin/reportes"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Reportes</span>
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6">
          <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b px-8 py-4 flex items-center justify-end">
          <div className="flex items-center gap-4">
            <UserButton afterSignOutUrl="/" />
            <span className="text-sm text-gray-600">Admin</span>
          </div>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
