"use client";

import { useState } from "react";
import { ArrowLeft, CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";

const services = [
  { name: "Coloracion gloss", duration: "90 min", price: "$48.000", detail: "Brillo, tono y nutricion en una sesion." },
  { name: "Corte autoral", duration: "50 min", price: "$28.000", detail: "Diseño segun rostro, rutina y textura." },
  { name: "Facial luminoso", duration: "60 min", price: "$35.000", detail: "Limpieza, masaje y mascara hidratante." },
  { name: "Masaje reset", duration: "75 min", price: "$42.000", detail: "Cuello, espalda y piernas con aromaterapia." },
];

const stylists = ["Isidora", "Mara", "Antonia"];
const slots = ["10:00", "11:30", "15:00", "17:30"];

export default function SalonDemo() {
  const [serviceIndex, setServiceIndex] = useState(0);
  const [stylist, setStylist] = useState(stylists[0]);
  const [slot, setSlot] = useState(slots[1]);
  const [booked, setBooked] = useState(false);

  const service = services[serviceIndex];
  const summary = `${service.name} con ${stylist} a las ${slot}`;

  return (
    <main className="demo-page salon-demo">
      <Link href="/" className="demo-back demo-back-dark">
        <ArrowLeft size={16} /> Aura Web
      </Link>

      <section className="salon-grid">
        <div className="salon-copy">
          <header className="salon-brand">SEREIN</header>
          <div>
            <span className="salon-eyebrow">Estetica consciente</span>
            <h1>
              Tu santuario de <i>belleza</i>.
            </h1>
            <p>
              Escoge tratamiento, profesional y horario en una agenda clara pensada
              para reservar sin llamadas innecesarias.
            </p>
            <a className="demo-button demo-button-dark" href="#agenda">
              Agendar cita <CalendarCheck size={18} />
            </a>
          </div>
          <nav className="salon-links">
            <a href="#servicios">Tratamientos</a>
            <a href="#agenda">Agenda</a>
            <a href="#ubicacion">Ubicacion</a>
          </nav>
        </div>

        <aside className="salon-image">
          <div className="salon-card salon-card-interactive" id="servicios">
            <span>Servicios destacados</span>
            {services.map((item, index) => (
              <button
                key={item.name}
                className={serviceIndex === index ? "is-active" : ""}
                type="button"
                onClick={() => {
                  setServiceIndex(index);
                  setBooked(false);
                }}
              >
                <strong>{item.name}</strong>
                <small>{item.duration} | {item.price}</small>
              </button>
            ))}
          </div>
        </aside>
      </section>

      <section className="salon-booking" id="agenda">
        <div className="salon-booking-copy">
          <span className="demo-kicker">Agenda interactiva</span>
          <h2>{service.name}</h2>
          <p>{service.detail}</p>
          <div className="salon-service-meta">
            <span><Clock size={17} /> {service.duration}</span>
            <span>{service.price}</span>
          </div>
        </div>
        <div className="booking-widget">
          <label>
            Profesional
            <div className="choice-row">
              {stylists.map((name) => (
                <button
                  key={name}
                  className={stylist === name ? "is-active" : ""}
                  type="button"
                  onClick={() => {
                    setStylist(name);
                    setBooked(false);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </label>
          <label>
            Horario
            <div className="choice-row">
              {slots.map((item) => (
                <button
                  key={item}
                  className={slot === item ? "is-active" : ""}
                  type="button"
                  onClick={() => {
                    setSlot(item);
                    setBooked(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </label>
          <button className="demo-button demo-button-dark" type="button" onClick={() => setBooked(true)}>
            Tomar horario
          </button>
          {booked ? (
            <p className="salon-status">
              <CheckCircle2 size={18} /> Cita guardada: {summary}.
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
