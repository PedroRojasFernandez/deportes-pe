// Define el entorno de ejecución para optimizar la ruta en Next.js
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { Webhook } from "svix";
import { headers } from "next/headers";
// Asegúrate de que esta importación a tu cliente Prisma sea correcta
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import type { WebhookEvent } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/nextjs/server";

// Define un tipo para asegurar que los datos del usuario son los esperados
function isUserActive(data: any): data is {
  id: string;
  email_addresses?: { id: string; email_address: string }[];
  primary_email_address_id?: string;
  first_name?: string;
  last_name?: string;
  phone_numbers?: { phone_number: string }[];
} {
  return "email_addresses" in data;
}

export async function POST(req: Request) {
  const responseHeaders = new Headers({
    "ngrok-skip-browser-warning": "true",
  });

  console.log("🔔 Webhook recibido - Iniciando verificación...");

  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  console.log("Secreto cargado:", WEBHOOK_SECRET);
  if (!WEBHOOK_SECRET) {
    console.error("❌ Missing CLERK_WEBHOOK_SECRET");
    return new NextResponse("Missing secret", {
      status: 500,
      headers: responseHeaders,
    });
  }

  // 1. Obtener el cuerpo de la solicitud y los encabezados Svix
  const rawBody = await req.text();
  const heads = headers();
  const svix_id = heads.get("svix-id");
  const svix_timestamp = heads.get("svix-timestamp");
  const svix_signature = heads.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error("❌ Missing svix headers");
    return new NextResponse("Missing svix headers", {
      status: 400,
      headers: responseHeaders,
    });
  }

  // 2. Verificar la firma del Webhook (Seguridad)
  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(rawBody, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("❌ Invalid signature:", err);
    return new NextResponse("Invalid signature", {
      status: 400,
      headers: responseHeaders,
    });
  }

  const eventType = evt.type;
  console.log(`👉 Evento verificado: ${eventType}`);

  // 3. Procesar el Evento
  try {
    const data = evt.data;

    // El ID de Clerk es fundamental
    if (!data.id) {
      console.error("❌ Webhook sin user.id");
      return NextResponse.json(
        { error: "Missing Clerk user ID" },
        { status: 400, headers: responseHeaders }
      );
    }

    const clerkId = data.id;

    // --- MANEJO DE CREACIÓN Y ACTUALIZACIÓN (UPSERT) ---
    if (
      (eventType === "user.created" || eventType === "user.updated") &&
      isUserActive(data)
    ) {
      // Intenta obtener el email primario
      const email =
        data.email_addresses?.find(
          (e) => e.id === data.primary_email_address_id
        )?.email_address || data.email_addresses?.[0]?.email_address;

      if (!email) {
        console.error("❌ El usuario no tiene email");
        return NextResponse.json(
          { error: "User has no primary email" },
          { status: 400, headers: responseHeaders }
        );
      }

      // Concatena nombre y apellido, usando null si está vacío
      const name =
        `${data.first_name || ""} ${data.last_name || ""}`.trim() || null;
      // Toma el primer número de teléfono si existe
      const phone = data.phone_numbers?.[0]?.phone_number || null;

      // Realiza la operación UPSERT (Actualiza si existe, crea si no)
      await prisma.user.upsert({
        where: { clerkId: data.id },
        update: { email, name, phone },
        create: {
          clerkId: data.id,
          email,
          name,
          phone,
          role: "CUSTOMER", // Fijo como CUSTOMER en la creación
        },
      });

      console.log(
        eventType === "user.created"
          ? `🟢 Usuario creado en BD: ${email}`
          : `🟡 Usuario actualizado en BD: ${email}`
      );
    }

    // --- MANEJO DE ELIMINACIÓN ---
    if (eventType === "user.deleted") {
      // Elimina el usuario de la BD
      await prisma.user.deleteMany({ where: { clerkId } });
      console.log(`🗑 Usuario eliminado de BD: ${clerkId}`);
    }

    // Respuesta de éxito al webhook
    return NextResponse.json({ ok: true }, { headers: responseHeaders });
  } catch (error) {
    // 4. Capturar errores de base de datos (Prisma)
    console.error("❌ Error procesando webhook:", error);
    return new NextResponse("Internal server error during database operation", {
      status: 500, // Devuelve 500 si Prisma falla
      headers: responseHeaders,
    });
  }
}
