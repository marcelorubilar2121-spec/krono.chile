import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  Database,
  Landmark,
  Mail,
  MapPin,
  Scale,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad · Crónicas y Misterios de Santiago",
  description:
    "Política de Privacidad oficial de Crónicas y Misterios de Santiago (Crónica Urbana): uso de GPS en primer plano, almacenamiento local y protección del patrimonio cultural de Chile.",
};

// Edita aquí el correo oficial de contacto del desarrollador antes de publicar en Play Console
const DEVELOPER_CONTACT_EMAIL = "contacto@cronicaurbana.cl";
const EFFECTIVE_DATE = "Abril de 2026";

export default function PrivacidadPage() {
  return (
    <main className="min-h-dvh w-full bg-[radial-gradient(ellipse_at_top,_#2C1E16_0%,_#1C140D_52%,_#110c08_100%)] px-4 py-8 text-[#f4e8d1] sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            data-testid="back-to-map-link"
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-[#2C1E16]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-200 shadow-lg transition hover:border-amber-300 hover:bg-[#3a281d] hover:text-amber-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Mapa
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-[#1C140D]/80 px-3 py-1 text-[11px] font-semibold text-amber-300/90">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Vigencia: {EFFECTIVE_DATE}
          </span>
        </div>

        {/* Header Parchment Card */}
        <header className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-gradient-to-br from-[#2C1E16]/95 via-[#221710]/95 to-[#160f0a]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-400/60 bg-gradient-to-br from-amber-500/25 to-[#1C140D] text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.28)]">
              <Compass className="h-7 w-7" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400/90">
                Crónicas y Misterios de Santiago · Crónica Urbana
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold tracking-wide text-amber-50 sm:text-3xl">
                Política de Privacidad
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#e6d5b8]/90">
                Tu privacidad y seguridad son esenciales. Este documento explica
                de forma clara y transparente cómo funciona nuestra aplicación
                de exploración histórica, qué permisos solicita y cómo protege
                tus datos en tu dispositivo.
              </p>
            </div>
          </div>
        </header>

        {/* Main Sections */}
        <div className="space-y-4">
          {/* 1. Uso de Ubicación (GPS) */}
          <section
            data-testid="privacy-gps-section"
            className="rounded-2xl border border-amber-400/25 bg-[#1f1610]/90 p-5 shadow-xl sm:p-6"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                <MapPin className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-amber-100">
                1. Uso de Ubicación (GPS)
              </h2>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#e8dac0]/90">
              <p>
                La aplicación utiliza la{" "}
                <strong className="text-amber-200">
                  ubicación precisa del dispositivo en tiempo real
                </strong>{" "}
                únicamente mientras la aplicación se encuentra abierta y activa
                en pantalla (en primer plano), con el único propósito de:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-[#e6d5b8]/85">
                <li>
                  Mostrar tu posición actual sobre el mapa histórico de Santiago
                  y la Región Metropolitana.
                </li>
                <li>
                  Calcular localmente la distancia en metros hacia los puntos de
                  interés histórico, calles patrimoniales, rutas temáticas y
                  zonas de avistamiento.
                </li>
                <li>
                  Activar el botón de descubrimiento y desbloquear trivias
                  cuando te encuentras dentro del radio de captura (40 metros).
                </li>
              </ul>
              <p className="rounded-xl border border-emerald-500/30 bg-emerald-950/35 px-3.5 py-2.5 text-xs font-medium text-emerald-200 sm:text-sm">
                <strong>Sin rastreo ni envío externo:</strong> La aplicación{" "}
                <strong>no rastrea tu ubicación en segundo plano</strong>, no
                crea perfiles de desplazamiento y{" "}
                <strong>
                  nunca envía, almacena en servidores propios ni vende tus
                  coordenadas GPS a terceros
                </strong>
                .
              </p>
            </div>
          </section>

          {/* 2. Almacenamiento Local */}
          <section
            data-testid="privacy-storage-section"
            className="rounded-2xl border border-amber-400/25 bg-[#1f1610]/90 p-5 shadow-xl sm:p-6"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                <Database className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-amber-100">
                2. Almacenamiento Local en tu Dispositivo
              </h2>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#e8dac0]/90">
              <p>
                No requerimos crear cuenta, correo electrónico ni contraseña
                para jugar. Todo el progreso del jugador se guarda
                exclusivamente de forma local en el navegador o dispositivo del
                usuario mediante{" "}
                <code className="rounded bg-black/40 px-1.5 py-0.5 text-xs text-amber-300">
                  localStorage
                </code>
                :
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-[#e6d5b8]/85">
                <li>
                  Puntos históricos descubiertos, fechas de hallazgo y progreso
                  en misiones temáticas.
                </li>
                <li>
                  Puntos de experiencia (XP), rango de explorador, medallas,
                  lupas de investigación, mapas de cofres y reliquias de{" "}
                  <strong>Mi Grimorio</strong>.
                </li>
                <li>
                  Fotografías personales que el usuario decida adjuntar
                  voluntariamente a un punto (permanecen únicamente en su propio
                  dispositivo y no se suben a servidores remotos).
                </li>
              </ul>
              <p className="text-xs text-[#d6c2a1]/80 sm:text-sm">
                Puedes eliminar todos tus datos locales en cualquier momento
                borrando los datos del sitio o de la aplicación desde los
                ajustes de tu navegador o dispositivo Android.
              </p>
            </div>
          </section>

          {/* 3. Servicios de Mapas y Audio Local */}
          <section className="rounded-2xl border border-amber-400/25 bg-[#1f1610]/90 p-5 shadow-xl sm:p-6">
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 text-sky-300">
                <Landmark className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-amber-100">
                3. Cartografía de Terceros y Audio Procedural
              </h2>
            </div>
            <div className="space-y-2 text-sm leading-relaxed text-[#e8dac0]/90">
              <p>
                Para mostrar las capas cartográficas del mapa, la aplicación
                descarga teselas públicas desde proveedores de cartografía
                estándar (OpenFreeMap, OpenStreetMap y Esri). Estas solicitudes
                solo obtienen los bloques visuales del mapa del área visualizada
                y no incluyen identificadores personales ni datos del Grimorio.
              </p>
              <p>
                La música ambiental y los efectos de papel pergamino se generan
                de forma procedural directamente en tu dispositivo mediante la{" "}
                <strong>Web Audio API</strong> nativa; la aplicación no solicita
                ni utiliza acceso al micrófono.
              </p>
            </div>
          </section>

          {/* 4. Patrimonio y Seguridad */}
          <section
            data-testid="privacy-heritage-section"
            className="rounded-2xl border border-red-500/35 bg-gradient-to-br from-[#2b1512]/95 via-[#211510]/95 to-[#1a120d]/95 p-5 shadow-xl sm:p-6"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-400/50 bg-red-500/15 text-red-300">
                <Scale className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-amber-100">
                4. Patrimonio Cultural y Seguridad en Terreno
              </h2>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#e8dac0]/90">
              <p>
                Esta aplicación tiene fines culturales, educativos y
                recreativos. Al explorar la ciudad físicamente, el usuario se
                compromete a:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-[#e6d5b8]/85">
                <li>
                  Mantener siempre atención a su entorno, respetar las{" "}
                  <strong>normas de tránsito</strong> y no interactuar con la
                  pantalla mientras conduce o cruza calles.
                </li>
                <li>
                  Respetar estrictamente la <strong>propiedad privada</strong>,
                  recintos cerrados, áreas restringidas y horarios oficiales de
                  parques, museos y monumentos.
                </li>
                <li>
                  Cumplir íntegramente la{" "}
                  <strong className="text-amber-200">
                    Ley N° 17.288 sobre Monumentos Nacionales de Chile
                  </strong>
                  : queda prohibido excavar, dañar o sustraer piezas históricas,
                  fósiles o vestigios arqueológicos. Todo hallazgo arqueológico
                  o paleontológico en Chile pertenece por ley al Estado y está
                  protegido por el Consejo de Monumentos Nacionales.
                </li>
              </ul>
            </div>
          </section>

          {/* 5. Contacto y Fecha de Vigencia */}
          <section
            data-testid="privacy-contact-section"
            className="rounded-2xl border border-amber-400/35 bg-[#1f1610]/95 p-5 shadow-xl sm:p-6"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/45 bg-amber-500/15 text-amber-300">
                <Mail className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-amber-100">
                5. Contacto, Menores y Fecha de Vigencia
              </h2>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#e8dac0]/90">
              <p>
                La aplicación no recopila información personal identificable de
                menores ni adultos. Si tienes consultas sobre esta Política de
                Privacidad, sugerencias patrimoniales o solicitudes relacionadas
                con la publicación en Google Play Store, puedes escribir al
                equipo desarrollador a:
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-[#140e09]/90 px-4 py-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400/80">
                    Correo de Contacto del Desarrollador
                  </p>
                  <a
                    href={`mailto:${DEVELOPER_CONTACT_EMAIL}`}
                    className="text-sm font-bold text-amber-200 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-100"
                  >
                    {DEVELOPER_CONTACT_EMAIL}
                  </a>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400/80">
                    Última Actualización
                  </p>
                  <p className="text-sm font-semibold text-[#f4e8d1]">
                    {EFFECTIVE_DATE} (2026)
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Back CTA */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-amber-400/20 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#cbb896]/80">
            © 2026 Crónicas y Misterios de Santiago · Exploración Patrimonial
            Urbana
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1C140D] shadow-lg transition hover:brightness-105"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Mapa
          </Link>
        </footer>
      </div>
    </main>
  );
}
