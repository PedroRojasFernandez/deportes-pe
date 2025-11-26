"user client";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Search, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { currentUser } from "@clerk/nextjs/server";
import Pagination from "@/components/Pagination";
import NavbarUser from "@/components/NavbarUser";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { useUser } from "@clerk/nextjs";

interface Props {
  searchParams: {
    search?: string;
    page?: string;
  };
}

export default async function Home({ searchParams }: Props) {
  const search = searchParams?.search ?? "";
  const pageParam = searchParams?.page ?? "1";

  const page = Number(pageParam);
  const pageSize = 10;
  const skip = (page - 1) * pageSize;

  // Total productos para paginación
  const totalProductos = await prisma.product.count({
    where: {
      status: "PUBLISHED",
      name: searchParams?.search
        ? { contains: searchParams.search, mode: "insensitive" }
        : undefined,
    },
  });
  const totalPages = Math.ceil(totalProductos / pageSize);

  // Productos actuales
  const productos = await prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      name: searchParams?.search
        ? { contains: searchParams.search, mode: "insensitive" }
        : undefined,
    },
    orderBy: { createdAt: "desc" },
    skip,
    take: pageSize,
  });

  // const clerkId = localStorage.getItem("clerkId");

  // if (clerkId) {
  //   const res = await fetch(`/api/get-user?clerkId=${clerkId}`);
  //   const userData = await res.json();
  //   console.log(userData);
  // }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🏃</span>
              <span className="text-xl font-bold text-blue-600">
                Deportes.PE
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600">
                Inicio
              </Link>
              <Link
                href="/catalogo"
                className="text-gray-700 hover:text-blue-600"
              >
                Diseña tu camiseta
              </Link>
              <Link
                href="/proceso"
                className="text-gray-700 hover:text-blue-600"
              >
                Nuestro Proceso
              </Link>
              <Link
                href="/nosotros"
                className="text-gray-700 hover:text-blue-600"
              >
                Nosotros
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </button>

              <NavbarUser />
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Catálogo de Diseños
        </h1>
        <p className="text-gray-600 mb-8">
          Explora nuestra colección de polos deportivos
        </p>

        {/* Search Bar */}
        <form className="max-w-2xl mx-auto relative" method="GET">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            name="search"
            placeholder="Buscar diseños..."
            className="pl-12 h-12 text-lg"
            defaultValue={searchParams?.search || ""}
          />
          <button type="submit" className="hidden">
            Buscar
          </button>
        </form>
      </div>
      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {productos.map((producto) => (
            <Link
              key={producto.id}
              href={`/producto/${producto.id}`}
              className="group"
            >
              <div className="bg-white rounded-lg overflow-hidden border hover:shadow-lg transition-shadow">
                <div className="relative aspect-square bg-gray-900">
                  <Image
                    src={producto.imageUrl}
                    alt={producto.name}
                    fill
                    className="object-cover"
                  />
                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                    {producto.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">
                    {producto.sourceUrl || "https://www.wforth.com"}
                  </p>
                  <p className="text-blue-600 font-bold text-lg">
                    {formatPrice(Number(producto.price))}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {productos.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No hay productos disponibles en este momento
            </p>
          </div>
        )}

        {/* Paginación */}
        {totalPages > 1 && (
          <Pagination totalPages={totalPages} currentPage={page} />
        )}
      </div>
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-lg font-bold">Deportes.PE</h2>
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Todos los derechos reservados
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/nosotros" className="hover:text-blue-400">
              Nosotros
            </Link>
            <Link href="/proceso" className="hover:text-blue-400">
              Nuestro Proceso
            </Link>
            <Link href="/catalogo" className="hover:text-blue-400">
              Diseña tu camiseta
            </Link>
          </div>
        </div>
      </footer>
      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/51987654321"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}
