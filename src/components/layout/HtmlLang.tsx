"use client";

import { useEffect } from "react";

// Los dos idiomas comparten la raiz, y esa raiz escribe lang="es" en el <html>.
// Esto lo corrige en el navegador, tanto al entrar directo a /en como al cambiar
// de idioma sin recargar.
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
