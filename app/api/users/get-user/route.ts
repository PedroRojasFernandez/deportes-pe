// app/api/get-user/route.ts
export const runtime = "nodejs"; // obligatorio para Prisma

import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const clerkId = url.searchParams.get("clerkId");

  if (!clerkId) {
    return new Response(JSON.stringify({ error: "clerkId requerido" }), {
      status: 400,
    });
  }

  const user = await prisma.user.findUnique({
    where: { clerkId },
  });

  return new Response(JSON.stringify(user));
}
