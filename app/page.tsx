import {
  ArrowRight,
  Bot,
  CheckCircle2,
  LayoutDashboard,
  Scissors,
  ShoppingBag,
  Sparkles,
  Star,
  Utensils,
  Zap,
} from "lucide-react";
import { ContactForm } from "./contact-form";

const CustomLogo = () => (
  <svg 
    viewBox="0 0 100 100" 
    style={{ width: '30px', height: '30px', color: 'var(--accent-1)', marginRight: '8px', flexShrink: 0 }} 
    fill="currentColor"
  >
    <defs>
      {/* Astroid (4-pointed AI star) path */}
      <path id="startup-star" d="M 0 -1 Q 0 0 1 0 Q 0 0 0 1 Q 0 0 -1 0 Q 0 0 0 -1 Z" />
    </defs>
    {/* Central big star */}
    <use href="#startup-star" transform="translate(50, 50) scale(24)" />
    
    {/* 5 surrounding stars in dynamic sizes */}
    <use href="#startup-star" transform="translate(50, 12) scale(10)" />
    <use href="#startup-star" transform="translate(86.1, 38.3) scale(8)" />
    <use href="#startup-star" transform="translate(72.3, 80.7) scale(6)" />
    <use href="#startup-star" transform="translate(27.7, 80.7) scale(6)" />
    <use href="#startup-star" transform="translate(13.9, 38.3) scale(8)" />
  </svg>
);

const solutions = [
  {
    icon: Utensils,
    title: "Restaurantes",
    description:
      "Cartas digitales, reservas, eventos privados y una portada que vende la experiencia antes de la primera visita.",
    href: "/demo/restaurante",
    accent: "Mesa lista en 3 clics",
    preview: "Reserva interactiva",
  },
  {
    icon: Scissors,
    title: "Estética & bienestar",
    description:
      "Servicios, agenda, tratamientos destacados y WhatsApp integrado para convertir consultas en citas.",
    href: "/demo/peluqueria",
    accent: "Agenda sin fricción",
    preview: "Agenda en vivo",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description:
      "Catálogos rápidos, fichas claras, campañas de temporada y una compra pensada para móvil.",
    href: "/demo/ecommerce",
    accent: "Compra enfocada",
    preview: "Tienda navegable",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Lanzamiento rápido",
    description: "Prototipo navegable en días, no en meses.",
  },
  {
    icon: Bot,
    title: "IA aplicada con criterio",
    description: "Copy, estructura y automatizaciones útiles para tu operación.",
  },
  {
    icon: LayoutDashboard,
    title: "Diseño editable",
    description: "Secciones claras para crecer sin rehacer la web completa.",
  },
];

const process = [
  ["01", "Diagnóstico", "Revisamos tu oferta, competencia y objetivo comercial."],
  ["02", "Prototipo", "Armamos una versión navegable con copy y estructura real."],
  ["03", "Refinamiento", "Pulimos visuales, responsive, rendimiento y conversiones."],
  ["04", "Publicación", "Dejamos tu web lista para campañas, SEO y contacto."],
];

export default function Home() {
  return (
    <>
      <div className="bg-aura" />

      <header className="header-wrapper">
        <nav className="navbar" aria-label="Navegación principal">
          <a href="/" className="logo" aria-label="CheckYourWeb, inicio">
            <CustomLogo />
            CheckYourWeb
          </a>
          <div className="nav-links">
            <a href="#soluciones">Soluciones</a>
            <a href="#proceso">Proceso</a>
            <a href="#contacto">Contacto</a>
          </div>
          <a className="btn btn-glass btn-nav" href="#contacto">
            Cotizar
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="badge animate-fade-up">Webs premium para negocios locales</div>
              <h1 className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
                Tu web no debería verse como una plantilla.
              </h1>
              <p className="hero-lead animate-fade-up" style={{ animationDelay: "0.2s" }}>
                Diseñamos sitios rápidos, elegantes y orientados a conversión para restaurantes,
                salones, tiendas y servicios que necesitan verse confiables desde el primer toque.
              </p>
              <div className="hero-buttons animate-fade-up" style={{ animationDelay: "0.3s" }}>
                <a href="#soluciones" className="btn btn-primary">
                  Ver demos <ArrowRight size={18} />
                </a>
                <a href="#contacto" className="btn btn-glass">
                  Agendar diagnóstico
                </a>
              </div>
              <div className="trust-row" aria-label="Indicadores de servicio">
                <span>
                  <strong>7-14 días</strong>
                  salida inicial
                </span>
                <span>
                  <strong>100%</strong>
                  responsive
                </span>
                <span>
                  <strong>IA + diseño</strong>
                  criterio humano
                </span>
              </div>
            </div>

            <div className="hero-panel" aria-label="Vista previa del panel de proyecto">
              <div className="panel-toolbar">
                <span />
                <span />
                <span />
              </div>
              <div className="panel-preview">
                <div className="preview-image" />
                <div className="preview-content">
                  <div>
                    <small>Proyecto activo</small>
                    <h2>Restaurant Noir</h2>
                  </div>
                  <div className="preview-metric">
                    <strong>+38%</strong>
                    reservas desde móvil
                  </div>
                </div>
              </div>
              <div className="panel-list">
                {["Copy de conversión", "Diseño responsive", "Integración WhatsApp"].map((item) => (
                  <div key={item}>
                    <CheckCircle2 size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-compact">
          <div className="container benefits-grid">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article className="benefit" key={title}>
                <Icon size={22} />
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="soluciones" className="section">
          <div className="container">
            <div className="section-header">
              <div className="badge">Demos por industria</div>
              <h2>
                Experiencias listas para <span className="text-gradient">vender mejor</span>
              </h2>
              <p>
                Cada demo muestra una dirección visual distinta y adaptable. La idea no es copiar,
                sino partir desde una base cuidada y transformarla en tu marca.
              </p>
            </div>

            <div className="grid">
              {solutions.map(({ icon: Icon, title, description, href, accent, preview }) => (
                <article className="card" key={title}>
                  <div className="demo-screen-wrap">
                    <div className="demo-screen" aria-hidden="true">
                      <div className="demo-screen-bar">
                        <span />
                        <span />
                        <span />
                        <strong>{preview}</strong>
                      </div>
                      <div className="demo-screen-stage">
                        <iframe src={href} title={`Vista previa ${title}`} loading="lazy" tabIndex={-1} />
                      </div>
                    </div>
                    <a className="demo-screen-open" href={href} aria-label={`Abrir demo de ${title}`}>
                      <ArrowRight size={18} />
                    </a>
                  </div>
                  <div className="card-topline">{accent}</div>
                  <div className="card-heading">
                    <div className="card-icon-wrapper">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <h3 className="card-title">{title}</h3>
                  </div>
                  <p className="card-desc">{description}</p>
                  <a href={href} className="btn btn-glass card-link">
                    Ver demo <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proceso" className="section">
          <div className="container">
            <div className="section-header">
              <div className="badge">Proceso</div>
              <h2>
                De idea dispersa a <span className="text-gradient">web publicada</span>
              </h2>
            </div>

            <div className="process-wrapper">
              {process.map(([number, title, description]) => (
                <article className="process-item" key={number}>
                  <div className="process-number">{number}</div>
                  <h3 className="process-title">{title}</h3>
                  <p className="process-desc">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section contact-section">
          <div className="container contact-grid">
            <div>
              <div className="badge">Siguiente paso</div>
              <h2>Cuéntanos qué vendes y te proponemos una dirección clara.</h2>
              <p>
                Ideal para negocios que necesitan verse profesionales, recibir más consultas y
                publicar rápido sin perder buen gusto.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="logo footer-logo">
          <CustomLogo />
          CheckYourWeb
        </div>
        <p>Diseño web estratégico, IA útil y ejecución cuidada.</p>
        <p className="footer-small">© 2026 CheckYourWeb. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}
