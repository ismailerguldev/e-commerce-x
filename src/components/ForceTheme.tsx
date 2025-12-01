// components/ForceTheme.tsx
"use client"; // <-- Bu satır çok önemli, hook kullanmamızı sağlar

import { useTheme } from "next-themes";
import { useEffect } from "react";

export default function ForceTheme() {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme("light");
    
    // Opsiyonel: Sayfadan çıkınca eski haline dönsün istersen:
    // return () => setTheme("system"); 
  }, [setTheme]);

  return null; // Bu component ekranda hiçbir şey göstermez, sadece perde arkasında çalışır.
}