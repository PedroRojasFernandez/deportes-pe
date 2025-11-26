import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const description = (formData.get("description") as string) || "";
    const sku = formData.get("sku") as string;
    const price = parseFloat(formData.get("price") as string);
    const stock = Number(formData.get("stock"));
    const status = formData.get("status") as "DRAFT" | "PUBLISHED" | "ARCHIVED";
    const sourceUrl = (formData.get("sourceUrl") as string) || null;

    // --- PROCESAR IMAGEN ---
    const imageFile = formData.get("image") as File;
    const buffer = Buffer.from(await imageFile.arrayBuffer());
    const fileName = `${Date.now()}-${imageFile.name}`;
    const filePath = path.join(process.cwd(), "public", "images", fileName);

    // Guardar archivo en public/images
    fs.writeFileSync(filePath, buffer);

    const imageUrl = `/images/${fileName}`; // Ruta pública para la web

    const newProduct = await prisma.product.create({
      data: {
        name,
        description,
        sku,
        price,
        stock,
        status,
        sourceUrl,
        imageUrl,
      },
    });

    return NextResponse.json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Error creating product" },
      { status: 500 }
    );
  }
}
