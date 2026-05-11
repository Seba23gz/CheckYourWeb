"use client";

import { useState } from "react";
import { ArrowLeft, CalendarCheck, Clock, MapPin, Phone, Users } from "lucide-react";
import Link from "next/link";

const menu = {
  entradas: [
    ["Tartar de res", "Alcaparras, yema curada y pan brioche", "$12.900"],
    ["Ostras frias", "Mignonette citrica y pepino", "$15.900"],
    ["Burrata tibia", "Tomates asados y pesto de pistacho", "$11.900"],
  ],
  fondos: [
    ["Filete al rescoldo", "Pure ahumado, chalotas y jus de vino", "$24.900"],
    ["Ravioles de zapallo", "Mantequilla tostada y salvia", "$18.900"],
    ["Pesca del dia", "Emulsion de hierbas y vegetales grillados", "$22.900"],
  ],
  vinos: [
    ["Pinot Noir reserva", "Frutal, fresco y elegante", "$8.900"],
    ["Chardonnay costa", "Mineral, untuoso y largo", "$7.900"],
    ["Espumante brut", "Burbuja fina para comenzar", "$6.900"],
  ],
};

const times = ["18:30", "19:15", "20:00", "20:45", "21:30"];

export default function RestaurantDemo() {
  const [course, setCourse] = useState<keyof typeof menu>("entradas");
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState(times[2]);
  const [confirmed, setConfirmed] = useState(false);

  const selectedMenu = menu[course];
  const reservationText = `${people} personas a las ${time}`;

  return (
    <main className="demo-page restaurant-demo">
      <Link href="/" className="demo-back demo-back-light">
        <ArrowLeft size={16} /> Aura Web
      </Link>

      <header className="demo-nav">
        <div className="demo-brand">NOIR</div>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#reservas">Reservas</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="restaurant-hero restaurant-hero-rich">
        <div className="restaurant-copy">
          <span>Restaurante de autor</span>
          <h1>Alta cocina con reservas simples.</h1>
          <p>
            Explora la carta, elige horario y deja lista una reserva simulada desde
            cualquier dispositivo.
          </p>
          <a href="#reservas" className="demo-button demo-button-light">
            Reservar mesa <CalendarCheck size={18} />
          </a>
        </div>

        <aside className="restaurant-panel" id="menu" aria-label="Carta destacada">
          <div className="demo-tabs" role="tablist" aria-label="Secciones de menu">
            {Object.keys(menu).map((item) => (
              <button
                key={item}
                className={course === item ? "is-active" : ""}
                type="button"
                onClick={() => setCourse(item as keyof typeof menu)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="restaurant-dishes">
            {selectedMenu.map(([name, description, price]) => (
              <article key={name}>
                <div>
                  <h2>{name}</h2>
                  <p>{description}</p>
                </div>
                <strong>{price}</strong>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section id="reservas" className="restaurant-booking">
        <div>
          <span className="demo-kicker">Reserva express</span>
          <h2>{reservationText}</h2>
        </div>
        <div className="people-stepper" aria-label="Cantidad de personas">
          <button type="button" onClick={() => setPeople(Math.max(1, people - 1))}>
            -
          </button>
          <span>
            <Users size={18} /> {people}
          </span>
          <button type="button" onClick={() => setPeople(Math.min(8, people + 1))}>
            +
          </button>
        </div>
        <div className="time-pills" aria-label="Horarios disponibles">
          {times.map((slot) => (
            <button
              key={slot}
              className={time === slot ? "is-active" : ""}
              type="button"
              onClick={() => setTime(slot)}
            >
              {slot}
            </button>
          ))}
        </div>
        <button className="demo-button demo-button-light" type="button" onClick={() => setConfirmed(true)}>
          Confirmar reserva
        </button>
        {confirmed ? <p className="booking-status">Mesa pre-reservada para {reservationText}.</p> : null}
      </section>

      <section id="contacto" className="restaurant-info">
        <div>
          <MapPin size={20} />
          <span>Av. Nueva Costanera 3900</span>
        </div>
        <div>
          <Clock size={20} />
          <span>Mar - Dom | 18:00 - 23:30</span>
        </div>
        <div>
          <Phone size={20} />
          <span>+56 9 5555 1234</span>
        </div>
      </section>
    </main>
  );
}
