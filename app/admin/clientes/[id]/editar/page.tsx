import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditClienteForm from "./edit-form";

export default async function EditarClientePage({
  params,
}: {
  params: { id: string };
}) {
  const cliente = await prisma.user.findUnique({
    where: { id: params.id },
  });

  if (!cliente) {
    notFound();
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Editar Cliente</h1>
      <EditClienteForm cliente={cliente} />
    </div>
  );
}
