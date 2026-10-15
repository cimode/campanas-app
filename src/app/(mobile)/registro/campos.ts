import type { CSSProperties } from "react";
import { theme } from "@/lib/theme";

// Shared by the leader sign-up and the friend → leader upgrade form.

export const municipiosPorDepartamento: Record<string, string[]> = {
  Santander: ["Bucaramanga", "Girón", "Floridablanca", "Piedecuesta"],
  Antioquia: ["Medellín", "Envigado", "Bello", "Itagüí"],
};

export const labelStyle: CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: theme.muted,
};

export const uniqueLabelStyle: CSSProperties = { ...labelStyle, display: "flex", justifyContent: "space-between" };

export const fieldStyle: CSSProperties = {
  height: 48,
  padding: "0 14px",
  border: `1.5px solid ${theme.border}`,
  borderRadius: 12,
  background: "#FFFFFF",
  font: "inherit",
  fontSize: 16,
  color: theme.ink,
  minWidth: 0,
};

/** Selects are border-box by UA default; stretch them across their grid cell. */
export const selectStyle: CSSProperties = { ...fieldStyle, width: "100%", boxSizing: "border-box" };

export const col: CSSProperties = { display: "flex", flexDirection: "column", gap: 4 };
export const grid2: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 };
