"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useToast } from "@/components/Toast";
import { routes } from "@/lib/routes";
import { guardarLider, useAmigo } from "@/lib/sesion";
import { fontCondensed, theme } from "@/lib/theme";
import { col, fieldStyle, grid2, labelStyle, municipiosPorDepartamento, selectStyle } from "../../registro/campos";

/** Groups digits by thousands like the placeholder: "1 020 304 050". */
function formatCedula(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/**
 * Friend → leader upgrade. The friend form already collected (and WhatsApp validated) name, email, phone
 * and cédula and the terms were accepted there, so this only asks for what a leader needs on top.
 */
export function Screen() {
  const router = useRouter();
  const toast = useToast();
  const amigo = useAmigo();

  const [departamento, setDepartamento] = useState("Santander");
  const [municipio, setMunicipio] = useState("Bucaramanga");
  const [clave, setClave] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [intentado, setIntentado] = useState(false);

  const claveCorta = clave.length < 8;
  const claveError = claveCorta && (intentado || clave.length > 0);

  function onDepartamento(value: string) {
    setDepartamento(value);
    setMunicipio(municipiosPorDepartamento[value][0]);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setIntentado(true);
    if (claveCorta) {
      toast("La clave de acceso debe tener mínimo 8 caracteres.", "warning");
      return;
    }
    setSubmitting(true);
    guardarLider({ nombre: amigo.nombre, municipio });
    toast(`¡Listo, ${amigo.nombre.split(/\s+/)[0]}! Ya eres líder.`, "success");
    router.push(routes.perfil);
  }

  const datos = [
    { label: "Nombre", value: amigo.nombre },
    { label: "Cédula", value: formatCedula(amigo.cedula) },
    { label: "WhatsApp", value: amigo.telefono, ok: true },
    { label: "Email", value: amigo.email },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        background: theme.bg,
        overflow: "hidden",
        color: theme.ink,
      }}
    >
      <div
        style={{
          background: theme.primary,
          color: "#FFFFFF",
          padding: "60px 24px 22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <Link
            href={routes.perfilAmigo}
            aria-label="Volver"
            className="press"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "rgba(255,255,255,0.16)",
              color: "#FFFFFF",
              textDecoration: "none",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </Link>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: theme.accent,
              padding: "6px 10px",
              borderRadius: 999,
            }}
          >
            Último paso
          </span>
        </div>
        <h1 style={{ margin: 0, fontFamily: fontCondensed, fontWeight: 800, fontSize: 40, lineHeight: 0.95, textTransform: "uppercase" }}>
          Conviértete en líder
        </h1>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, opacity: 0.9 }}>
          Ya tenemos tus datos de amigo. Solo te faltan tu zona y una clave de acceso.
        </p>
      </div>

      <form
        id="amigo-a-lider"
        onSubmit={onSubmit}
        noValidate
        className="fade-up"
        style={{ flexGrow: 1, minHeight: 0, padding: "20px 24px 12px 24px", display: "flex", flexDirection: "column", gap: 12, overflowY: "auto" }}
      >
        <section
          aria-labelledby="datos-title"
          style={{ background: "#FFFFFF", border: `1.5px solid ${theme.border}`, borderRadius: 14, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}
        >
          <h2 id="datos-title" style={{ ...labelStyle, margin: 0, display: "flex", justifyContent: "space-between" }}>
            <span>Tus datos de amigo</span>
            <span style={{ color: theme.green }}>Ya registrados</span>
          </h2>
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", columnGap: 12, rowGap: 6, fontSize: 14 }}>
            {datos.map((d) => (
              <div key={d.label} style={{ display: "contents" }}>
                <dt style={{ color: theme.muted }}>{d.label}</dt>
                <dd style={{ margin: 0, fontWeight: 600, overflowWrap: "anywhere", display: "flex", alignItems: "center", gap: 6 }}>
                  {d.value}
                  {d.ok && (
                    <span style={{ fontSize: 12, fontWeight: 700, color: theme.green }} aria-label="validado">
                      ✓ validado
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div style={grid2}>
          <div style={col}>
            <label htmlFor="departamento" style={labelStyle}>
              Departamento
            </label>
            <select id="departamento" className="field" value={departamento} onChange={(e) => onDepartamento(e.target.value)} style={selectStyle}>
              {Object.keys(municipiosPorDepartamento).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div style={col}>
            <label htmlFor="municipio" style={labelStyle}>
              Municipio
            </label>
            <select id="municipio" className="field" value={municipio} onChange={(e) => setMunicipio(e.target.value)} style={selectStyle}>
              {municipiosPorDepartamento[departamento].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={col}>
          <label htmlFor="clave" style={labelStyle}>
            Clave de acceso
          </label>
          <input
            id="clave"
            type="password"
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            className="field"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            aria-invalid={claveError}
            aria-describedby={claveError ? "clave-hint" : undefined}
            style={{ ...fieldStyle, borderColor: claveError ? theme.red : theme.border }}
          />
          {claveError && (
            <span id="clave-hint" style={{ fontSize: 12, color: theme.red, fontWeight: 600 }}>
              Faltan {8 - clave.length} caracteres.
            </span>
          )}
        </div>

        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: theme.muted }}>
          Ya aceptaste los términos y la política de tratamiento de datos al registrarte como amigo.
        </p>
      </form>

      <div style={{ padding: "12px 24px 32px 24px", background: theme.bg, flexShrink: 0 }}>
        <button
          type="submit"
          form="amigo-a-lider"
          className="press"
          disabled={submitting}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            boxSizing: "content-box",
            padding: 0,
            minHeight: 56,
            border: "none",
            borderRadius: 14,
            background: theme.accent,
            color: "#FFFFFF",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          {submitting ? "Activando…" : "Activar mi perfil de líder"}
        </button>
      </div>
    </div>
  );
}
