import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_OWNER,
  LEGAL_LOCATION,
} from "@/lib/content";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title:
    "Carlos Eden Lingan Borja (Charlie Lingan) — Titular y Director Editorial | DespachoListo.com",
  description:
    "Página oficial de titularidad y transparencia editorial de DespachoListo.com, propiedad de CARLOS EDEN LINGAN BORJA (Charlie Lingan). Propósito del proyecto en logística de impresión térmica 4×6, trayectoria empresarial y contacto oficial.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "profile",
    locale: "es_US",
    siteName: SITE_NAME,
    url: CANONICAL,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) | DespachoListo.com",
    description:
      "Información oficial del propietario y responsable editorial de DespachoListo.com: impresoras térmicas 4×6, etiquetas, balanzas y costos de despacho.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL}#profilepage`,
  url: CANONICAL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de DespachoListo.com",
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#carlos`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario y Director Editorial",
    description:
      "Emprendedor digital y creador de proyectos editoriales especializados en herramientas prácticas para comercio electrónico y estaciones de despacho.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header variant="dark" />
      <main>
        {/* Hero Band - Variant 3 Dark Fulfillment Studio */}
        <section className="hero pb-16 pt-28 sm:pb-20 sm:pt-32">
          <div className="hero-aurora" aria-hidden />
          <div className="hero-grid" aria-hidden />
          <div className="wrap relative">
            <div className="text-white/75 [&_a]:text-white/80 [&_a:hover]:text-fxlime [&_span]:text-white/60">
              <Breadcrumbs
                items={[
                  {
                    name: "Carlos Eden Lingan Borja",
                    href: "/carlos-eden-lingan-borja/",
                  },
                ]}
              />
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
              <div>
                <span className="chip text-fxlime">
                  <span className="h-2 w-2 rounded-full bg-fxlime" />
                  Titularidad Oficial &amp; Transparencia E-E-A-T
                </span>
                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
                  {LEGAL_OWNER}
                  <span className="mt-2 block text-gradient text-2xl sm:text-3xl">
                    Más conocido como Charlie Lingan
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Declaración formal de propiedad, dirección editorial y
                  responsabilidad legal de{" "}
                  <strong className="text-white">DespachoListo.com</strong>,
                  diseñada bajo estándares de transparencia para lectores,{" "}
                  <strong className="text-white">Google AdSense</strong>, el{" "}
                  <strong className="text-white">
                    Acuerdo Operativo de Amazon Afiliados
                  </strong>{" "}
                  y las directrices de calidad{" "}
                  <strong className="text-white">E-E-A-T</strong> de Google.
                </p>
              </div>

              <aside className="glass p-6 text-sm text-white/85">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-fxlime">
                  Ficha de Responsable Editorial
                </p>
                <dl className="mt-4 space-y-3">
                  <div className="flex flex-col border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-white/55">Titular legal</dt>
                    <dd className="font-display text-base font-bold text-white">
                      {LEGAL_OWNER}
                    </dd>
                  </div>
                  <div className="flex flex-col border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-white/55">Nombre público</dt>
                    <dd className="font-semibold text-white">Charlie Lingan</dd>
                  </div>
                  <div className="flex flex-col border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-white/55">Rol en el portal</dt>
                    <dd className="text-white/90">
                      Fundador, Propietario y Director Editorial
                    </dd>
                  </div>
                  <div className="flex flex-col border-b border-white/10 pb-2.5">
                    <dt className="text-xs text-white/55">Sede editorial</dt>
                    <dd className="text-white/90">{LEGAL_LOCATION}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-xs text-white/55">Contacto directo</dt>
                    <dd>
                      <a
                        href="mailto:info@charlielingan.com"
                        className="font-semibold text-fxlime hover:underline"
                      >
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Main Content - Variant 3 Asymmetric Sidebar + Editorial Stack */}
        <section className="wrap py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.45fr] lg:items-start">
            {/* Sticky Left Rail: Trajectory & Contact */}
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Business Trajectory Credential Card */}
              <div className="card card-static overflow-hidden">
                <div className="bg-gradient-to-br from-fxink via-[#162238] to-fxink2 p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-fxlime">
                    Trayectoria Empresarial
                  </p>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-white">
                    Emprendimiento Digital y Construcción de Marcas
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    Detrás de cada comparativa técnica hay experiencia real
                    gestionando operaciones comerciales, comercio electrónico y
                    proyectos digitales propios.
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    Como emprendedor digital y constructor de negocios con
                    identidad consolidada, la trayectoria empresarial de{" "}
                    <strong className="text-fxink">Charlie Lingan</strong>{" "}
                    integra iniciativas y marcas consolidadas como{" "}
                    <strong className="text-fxink">You Minox</strong>,{" "}
                    <strong className="text-fxink">Venzzio</strong> y{" "}
                    <strong className="text-fxink">Proflimsa</strong>.
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl border border-[var(--line)] bg-fxsky px-2 py-3">
                      <span className="block font-display text-sm font-extrabold text-fxink">
                        You Minox
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                        Ecosistema digital
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--line)] bg-fxsky px-2 py-3">
                      <span className="block font-display text-sm font-extrabold text-fxink">
                        Venzzio
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                        Marca comercial
                      </span>
                    </div>
                    <div className="rounded-xl border border-[var(--line)] bg-fxsky px-2 py-3">
                      <span className="block font-display text-sm font-extrabold text-fxink">
                        Proflimsa
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                        Operación empresarial
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Contact Card */}
              <div className="card card-static border-fxblue/25 bg-gradient-to-b from-fxcream/45 to-white p-6">
                <span className="eyebrow">Canal Directo</span>
                <h2 className="mt-2 font-display text-xl font-extrabold text-fxink">
                  Contacto Oficial del Titular
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  Si necesitas reportar un cambio técnico en un modelo de
                  impresora térmica, proponer una comparativa, solicitar una
                  corrección editorial o plantear una consulta comercial sobre{" "}
                  <strong className="text-fxink">DespachoListo.com</strong>,
                  escribe directamente al buzón oficial:
                </p>
                <div className="mt-4 rounded-2xl border border-[var(--line)] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Correo electrónico verificado
                  </p>
                  <a
                    href="mailto:info@charlielingan.com"
                    className="mt-1 inline-block font-display text-lg font-extrabold text-fxbluedeep hover:underline"
                  >
                    info@charlielingan.com
                  </a>
                </div>
                <p className="mt-3 text-xs text-[var(--muted)]">
                  Atención directa para consultas de lectores, verificación de
                  datos técnicos, avisos de cumplimiento y alianzas editoriales.
                </p>
              </div>
            </div>

            {/* Right Column: Bespoke Narrative Sections */}
            <div className="space-y-8">
              {/* Section 1: Ownership & Compliance */}
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Identidad y Responsabilidad</span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  ¿Quién es el propietario y responsable de DespachoListo.com?
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1e293b]">
                  <p>
                    El portal <strong>despacholisto.com</strong> es propiedad
                    exclusiva de{" "}
                    <strong>
                      CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                    </strong>
                    , quien asume formalmente el rol de fundador, titular legal
                    y director editorial del proyecto desde{" "}
                    <strong>{LEGAL_LOCATION}</strong>.
                  </p>
                  <p>
                    Publicar de manera abierta quién está detrás de cada guía es
                    una decisión deliberada de confianza. Cuando un emprendedor
                    va a invertir en equipamiento para su mesa de empaque, merece
                    saber con exactitud qué persona responde por la veracidad de
                    las pruebas, las tablas de compatibilidad y las
                    divulgaciones comerciales. Esta estructura cumple
                    íntegramente con las políticas de transparencia de{" "}
                    <strong>Google AdSense</strong>, las exigencias del{" "}
                    <strong>Acuerdo Operativo de Amazon Afiliados</strong>{" "}
                    (Amazon Associates Operating Agreement) y las directrices{" "}
                    <strong>E-E-A-T</strong> (Experiencia, Conocimiento,
                    Autoridad y Confiabilidad) de Google.
                  </p>
                </div>
              </article>

              {/* Section 2: Real Niche Purpose */}
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Propósito Real del Portal</span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Por qué construimos una guía especializada en despacho térmico
                  4×6
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1e293b]">
                  <p>
                    <strong>DespachoListo.com</strong> nació para resolver un
                    problema cotidiano que frena a miles de vendedores online de
                    habla hispana: elegir a ciegas su primera o siguiente
                    impresora térmica de etiquetas <strong>4×6 pulgadas</strong>{" "}
                    y terminar con drivers incompatibles, rollos que no caben en
                    la bandeja o costos ocultos por etiqueta.
                  </p>
                  <p>
                    En lugar de repetir fichas técnicas traducidas sin criterio,
                    el enfoque editorial de este sitio desglosa con números
                    concretos las diferencias prácticas entre equipos de marcas
                    como <strong>Rollo, MUNBYN y KNAON</strong>: cuánto rinden
                    según tu volumen diario de pedidos, qué esperar realmente de
                    la conexión <strong>Wi-Fi, Bluetooth o USB</strong>, cómo
                    configurar la impresión desde el teléfono móvil o la
                    computadora sin errores de escala y cuál es el{" "}
                    <strong>costo real cada 100 paquetes</strong> al combinar
                    etiquetas en rollo o plegadas (<em>fan-fold</em>),
                    portarrollos y balanzas digitales.
                  </p>
                  <div className="grid gap-3 pt-2 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[var(--line)] bg-fxsky p-4">
                      <p className="font-display text-sm font-extrabold text-fxink">
                        Comparativas por volumen
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                        Diferenciamos mesas de arranque de operaciones con
                        cientos de guías diarias para evitar sobregasto.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--line)] bg-fxsky p-4">
                      <p className="font-display text-sm font-extrabold text-fxink">
                        Cálculo real por 100 envíos
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                        Medimos el ahorro frente a tinta y cinta adhesiva con
                        precios transparentes de consumibles térmicos.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--line)] bg-fxsky p-4">
                      <p className="font-display text-sm font-extrabold text-fxink">
                        Estación sin fricción
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                        Guías prácticas de calibración, portarrollos, balanzas y
                        formatos para Shopify, Amazon y couriers.
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Section 3: Author Hub & Single External Dofollow Link */}
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Perfil Profesional y Ecosistema</span>
                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Compromiso de independencia y portafolio oficial
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1e293b]">
                  <p>
                    Ningún fabricante de impresoras térmicas, etiquetas ni
                    balanzas financia ni edita nuestras recomendaciones. Cuando
                    un equipo económico con Bluetooth resuelve perfectamente la
                    etapa inicial de una tienda, lo indicamos con claridad; y
                    cuando el volumen justifica pasar a Wi-Fi AirPrint o mayor
                    resolución en códigos de barras, explicamos el punto exacto
                    de retorno de inversión.
                  </p>
                  <p>
                    Si deseas conocer más a fondo la trayectoria profesional,
                    los proyectos digitales en curso y la visión empresarial de{" "}
                    <a
                      href="https://charlielingan.com"
                      className="font-bold text-fxbluedeep underline decoration-fxblue/40 underline-offset-4 hover:text-fxink"
                    >
                      Charlie Lingan
                    </a>
                    , puedes visitar su sitio web personal, donde centraliza sus
                    iniciativas como emprendedor y creador de recursos en línea.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-5 text-xs font-semibold">
                  <Link
                    href="/politica-editorial/"
                    className="rounded-full border border-[var(--line)] bg-fxsky px-3.5 py-2 text-fxink transition hover:border-fxblue hover:text-fxbluedeep"
                  >
                    Política editorial
                  </Link>
                  <Link
                    href="/divulgacion-de-afiliados/"
                    className="rounded-full border border-[var(--line)] bg-fxsky px-3.5 py-2 text-fxink transition hover:border-fxblue hover:text-fxbluedeep"
                  >
                    Divulgación de afiliados
                  </Link>
                  <Link
                    href="/aviso-legal/"
                    className="rounded-full border border-[var(--line)] bg-fxsky px-3.5 py-2 text-fxink transition hover:border-fxblue hover:text-fxbluedeep"
                  >
                    Aviso legal
                  </Link>
                  <Link
                    href="/sobre-nosotros/"
                    className="rounded-full border border-[var(--line)] bg-fxsky px-3.5 py-2 text-fxink transition hover:border-fxblue hover:text-fxbluedeep"
                  >
                    Sobre DespachoListo.com
                  </Link>
                  <Link
                    href="/contacto/"
                    className="rounded-full border border-[var(--line)] bg-fxsky px-3.5 py-2 text-fxink transition hover:border-fxblue hover:text-fxbluedeep"
                  >
                    Página de contacto
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
