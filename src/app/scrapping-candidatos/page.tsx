import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/lib/routes";
import { fontCondensed, theme } from "@/lib/theme";
import { SilentVideo } from "./SilentVideo";

export const metadata: Metadata = { title: "Scrapping de candidatos" };

// Only linked from the hub; intentionally absent from the desktop sidebar and the screens list.
export default function ScrappingCandidatosPage() {
  return (
    <div style={{ minHeight: "100dvh", background: theme.bg }}>
      <header style={{ background: theme.ink, color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -120, top: -140, width: 360, height: 360, borderRadius: "50%", background: theme.primary, opacity: 0.9 }} />
        <div className="relative mx-auto box-border max-w-6xl px-6 py-10 sm:px-10">
          <Link href={routes.hub} className="press" style={{ fontSize: 13, fontWeight: 600, color: "#FFFFFF", opacity: 0.85, textDecoration: "none" }}>
            ← Todas las pantallas
          </Link>
          <h1
            style={{ margin: "14px 0 10px", fontFamily: fontCondensed, fontWeight: 800, fontSize: "clamp(36px, 6vw, 60px)", lineHeight: 0.95, textTransform: "uppercase" }}
          >
            Scrapping de candidatos
          </h1>
          <p style={{ margin: 0, maxWidth: 620, fontSize: 16, lineHeight: 1.45, opacity: 0.9 }}>
            Automatización que recorre el sitio de la Registraduría y extrae la información de candidatos y puestos de votación.
          </p>
        </div>
      </header>

      <main className="mx-auto box-border max-w-6xl px-6 py-10 sm:px-10">
        <SilentVideo src="/scrapping/automation_video.mp4" poster="/scrapping/automation_poster.jpg" label="Demostración del scrapping de candidatos" />
      </main>
    </div>
  );
}
