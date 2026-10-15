"use client";

import { useSyncExternalStore } from "react";

// The mockup has no backend: the mobile flow hands data between screens through sessionStorage.

const FLUJO_KEY = "validacion:flujo";
const AMIGO_KEY = "amigo:datos";
const LIDER_KEY = "lider:datos";

/** /validacion is shared by the leader sign-up and the friend form; this remembers which one sent us there. */
export type Flujo = "lider" | "amigo";

export type AmigoDatos = { nombre: string; email: string; telefono: string; cedula: string };
export type LiderDatos = { nombre: string; municipio: string };

export const AMIGO_DEMO: AmigoDatos = { nombre: "Carlos Rojas", email: "carlos@correo.com", telefono: "+57 300 123 4421", cedula: "1098765432" };
export const LIDER_DEMO: LiderDatos = { nombre: "Laura Rincón", municipio: "Bucaramanga" };

function write(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // storage blocked: screens fall back to the demo data
  }
}

function read(key: string) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export const setFlujo = (flujo: Flujo) => write(FLUJO_KEY, flujo);
export const getFlujo = (): Flujo => (read(FLUJO_KEY) === "lider" ? "lider" : "amigo");

export const guardarAmigo = (datos: AmigoDatos) => write(AMIGO_KEY, JSON.stringify(datos));
export const guardarLider = (datos: LiderDatos) => write(LIDER_KEY, JSON.stringify(datos));

const subscribe = () => () => {};

/** Reads a stored record after hydration; empty fields keep the demo value. */
function useStored<T extends Record<string, string>>(key: string, demo: T): T {
  // Snapshot is the raw string so it stays referentially stable between renders.
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  if (!raw) return demo;
  try {
    const stored = JSON.parse(raw) as Partial<T>;
    const merged = { ...demo };
    for (const k of Object.keys(demo) as (keyof T)[]) {
      const v = stored[k];
      if (typeof v === "string" && v.trim()) merged[k] = v.trim() as T[keyof T];
    }
    return merged;
  } catch {
    return demo;
  }
}

export const useAmigo = () => useStored(AMIGO_KEY, AMIGO_DEMO);
export const useLider = () => useStored(LIDER_KEY, LIDER_DEMO);

export function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}
