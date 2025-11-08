// utilisateur/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/utilisateur/dashboard");
  }, [router]);

  return null; // rien à afficher ici
}
