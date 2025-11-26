import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const formData = await req.formData();

    const data = {
      name: formData.get("name") as string,
      description: (formData.get("description") as string) || null,
      sku: formData.get("sku") as string,
      price: parseFloat(formData.get("price") as string),
      imageUrl: formData.get("imageUrl") as string,
      sourceUrl: (formData.get("sourceUrl") as string) || null,
      stock: Number(formData.get("stock")),
      status: formData.get("status") as any,
    };

    await prisma.product.update({
      where: { id },
      data,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "No se pudo editar" }, { status: 500 });
  }
}
