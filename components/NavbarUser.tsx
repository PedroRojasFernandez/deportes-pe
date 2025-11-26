"use client";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function NavbarUser() {
  const { user: userClerk } = useUser();
  const id = userClerk?.id;

  // Guardar clerkId en localStorage
  useEffect(() => {
    if (id) {
      localStorage.setItem("clerkId", id);
      console.log("clerkId saved in localStorage:", id);
    }
  }, [id]);

  return (
    <>
      <SignedOut>
        <Link href="/sign-in">
          <Button>Iniciar Sesión</Button>
        </Link>
      </SignedOut>

      <SignedIn>
        <div className="flex items-center gap-2">
          <UserButton afterSignOutUrl="/" />
          <span className="text-sm text-gray-600 hidden md:block">
            {/* {userClerk?.firstName ? `Hola, ${userClerk.firstName}` : "Usuario"} */}
          </span>
        </div>
      </SignedIn>
    </>
  );
}
