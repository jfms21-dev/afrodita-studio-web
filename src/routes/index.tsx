import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CATEGORIES, formatPrice, type CategoryId } from "@/data/services";
import { SiteLayout, WA_URL, MAPS_URL, seo } from "@/components/SiteLayout";
import { HOME_GALLERY } from "@/data/home-gallery";
import { useInView } from "@/hooks/use-in-view";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Afrodita Studio — Manicura rusa y pedicura en Móstoles",
      "Afrodita Studio, en C. de la Concordia 1, Móstoles. Manicura rusa, uñas con diseños y pedicura spa. 5,0★ con 28 reseñas en Google.",
    ),
  component: Index,
});

function Index() {
  const [modal, setModal] = useState<CategoryId | null>(null);
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      const c = CATEGORIES.find((x) => x.id === h);
      if (c) { setModal(c.id); document.getElementById("servicios")?.scrollIntoView(); }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    document.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("hashchange", fromHash); document.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);
  return (
    <SiteLayout>
      <section className="hero" id="inicio">
        <div className="hero-text">
          <span className="eyebrow">Afrodita Studio</span>
          <h1>Tu espacio, tu cuidado, <em>tu esencia.</em></h1>
          <p>Especialistas en manicura rusa, pedicura spa y estilismo de uñas. Un rincón pensado para desconectar y regalarte el tiempo y el detalle que mereces.</p>
          <div className="hero-ctas">
            <Link to="/" hash="servicios" className="btn-outline">Descubre los servicios</Link>
            <a href={WA_URL} className="btn-solid" target="_blank" rel="noopener">Pide tu cita →</a>
          </div>
          <a className="hero-rating" href={MAPS_URL} target="_blank" rel="noopener">
            <span className="stars">★★★★★</span>
            <span><strong>5,0</strong> · 28 reseñas en Google</span>
          </a>
        </div>
        <div className="hero-img"><img src="/afrodita-studio-hero.webp" alt="Salón de Afrodita Studio con sillones rosas y lámpara de flores suspendida" loading="eager" fetchPriority="high" /></div>
      </section>

      <section className="trust">
        <div className="section-head">
          <span className="eyebrow">✦ Nuestra filosofía</span>
          <h2>Mimo <em>y profesionalidad</em></h2>
          <p>Cuidamos tus manos, tus pies y tu mirada: manicura, pedicura, extensiones de pestañas, especialistas en cejas y laminación coreana de cejas y pestañas. Todo con profesionales tituladas, máxima bioseguridad y productos de alta calidad, en un espacio de calma pensado para ti.</p>
          <PhilosophyIcons />
          <p>Creemos en el poder de la pausa, ese momento de desconexión que todas merecemos. Por eso cuidamos cada detalle para que vivas una experiencia de confianza total y salgas sintiéndote tú, con tu belleza natural realzada.</p>

        </div>
      </section>

      <section className="worlds" id="servicios">
        <div className="section-head">
          <span className="eyebrow">Lo que ofrecemos</span>
          <h2>Nuestras <em>categorías</em></h2>
        </div>
        <div className="worlds-grid">
          {CATEGORIES.map((c) => (
            <button type="button" key={c.id} className="world-card" aria-label={`Ver servicios de ${c.title}`} onClick={() => setModal(c.id)}><img src={c.img} alt={c.title} loading="lazy" /><div className="world-text"><h3>{c.title}</h3><span className="world-link">Ver servicios →</span></div></button>
          ))}
        </div>
      </section>

      <section className="gallery-wrap" id="galeria">
        <div className="section-head">
          <span className="eyebrow">Nuestros trabajos</span>
          <h2>El detalle <em>marca la diferencia</em></h2>
        </div>
        <div className="gallery">
          {HOME_GALLERY.map((photo) => (
            <figure key={photo.src} className={photo.big ? "big" : undefined}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
        <div className="gallery-more"><Link to="/galeria" className="world-link">Ver galería →</Link></div>
      </section>

      <section className="reviews-wrap" id="opiniones">
        <div className="section-head">
          <span className="eyebrow">Reseñas Google</span>
          <h2>Lo que dicen <em>nuestras clientas</em></h2>
          <p>5,0 de 5 estrellas · 28 reseñas</p>
        </div>
        <div className="review-grid">
          <div className="review-card"><div className="stars">★★★★★</div><p>"¡Un servicio increíble! Me hice el lifting coreano en las pestañas y las manos de Karen son de ángel. Ojalá estuviera más cerca de Madrid para poder ir todas las semanas y dejarme las uñas súper elegantes! Los diseños de Instagram me han dejado boquiabierta de tan lindos."</p><cite>Catarina O.</cite></div>
          <div className="review-card"><div className="stars">★★★★★</div><p>"Que os puedo decir que sois las mejores, el local una monada, unas grandes profesionales en el arte de manos y pies. Sales relajada y con un estilo y técnica, laminado de cejas y todo lo nuevo con pestañas. Ven a conocerlas y te quedarás encantadísima. Gracias Jessica y Karen."</p><cite>Gemma V.</cite></div>
          <div className="review-card"><div className="stars">★★★★★</div><p>"¡Estoy encantada con mi manicura! Mis uñas se ven preciosas y todo se hizo con muchísimo cuidado. ¡Gracias! 💅🏻✨"</p><cite>Irmak Y.</cite></div>
        </div>
      </section>

      <section className="cta-section">
        <span className="eyebrow">Reserva</span>
        <h2>¿Te reservamos <em>cita?</em></h2>
        <p>Escríbenos por WhatsApp y te buscamos hueco.</p>
        <div className="cta-row">
          <a href={WA_URL} className="btn-solid" target="_blank" rel="noopener">Pide tu cita →</a>
          <a href={WA_URL} className="btn-outline" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="section-head">
          <span className="eyebrow">Visítanos</span>
          <h2>Dónde y cuándo encontrarnos</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block"><h3>Dirección</h3><p>C. de la Concordia, 1, local K<br />28931 Móstoles, Madrid</p></div>
            <div className="contact-block"><h3>Teléfono / WhatsApp</h3><p><a href="tel:+34682297159">682 29 71 59</a></p></div>
            <div className="contact-block"><h3>Horario</h3><ul className="hours-list"><li><span>Lunes a viernes</span><span>10:00–20:00</span></li><li><span>Sábado</span><span>10:00–14:00</span></li><li><span>Domingo</span><span>Cerrado</span></li></ul></div>
          </div>
          <div className="contact-map">
            <iframe title="Mapa de Afrodita Studio" src="https://www.google.com/maps?q=Afrodita+Studio,+C.+de+la+Concordia+1,+M%C3%B3stoles&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
      {CATEGORIES.map((category) => (
        <div key={category.id} className={`modal-overlay${modal === category.id ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby={`title-${category.id}`}>
            <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Cerrar">×</button>
            <h3 id={`title-${category.id}`}>{category.title}</h3>
            {category.groups.map((group) => (
              <div className="svc-group" key={group.title}>
                <h4>{group.title}</h4>
                {group.services.map((service) => (
                  <div className="svc-row" key={service.name}><div><div className="svc-name">{service.name}</div><span className="svc-desc">{service.minutes} min</span></div><div className="svc-price">{formatPrice(service)}</div></div>
                ))}
              </div>
            ))}
            <a className="modal-cta alt" href={`${WA_URL.split("?")[0]}?text=${encodeURIComponent(`Hola, quiero información sobre ${category.title.toLowerCase()} en Afrodita Studio`)}`} target="_blank" rel="noopener">Pedir cita por WhatsApp</a>
          </div>
        </div>
      ))}
    </SiteLayout>
  );
}

function PhilosophyIcons() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  return (
    <div className="philosophy-icons" ref={ref} data-in={inView ? "true" : "false"}>
      <span className="phi-ic">
        <img className="phi-illu" src="/filosofia-mascarilla.png" alt="Ilustración de una profesional con mascarilla higiénica" loading="lazy" />
      </span>
    </div>
  );
}
