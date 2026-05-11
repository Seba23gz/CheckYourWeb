"use client";

import { FormEvent, useState } from "react";
import { CalendarCheck } from "lucide-react";

type SubmitState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/sebastiangomez2003@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("FormSubmit request failed");
      }

      form.reset();
      setSubmitState("sent");
    } catch {
      setSubmitState("error");
    }
  }

  const isSending = submitState === "sending";

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value="Nueva consulta desde Aura Web" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <label>
        Nombre
        <input name="nombre" placeholder="Tu nombre" required />
      </label>
      <label>
        Correo
        <input name="email" type="email" placeholder="tu@email.com" required />
      </label>
      <label>
        Tipo de negocio
        <input name="negocio" placeholder="Restaurante, tienda, servicio..." required />
      </label>
      <label>
        Qué necesitas
        <textarea name="mensaje" placeholder="Una web nueva, rediseño, reservas, tienda..." rows={4} />
      </label>
      <button className="btn btn-primary" type="submit" disabled={isSending}>
        {isSending ? "Enviando..." : "Enviar consulta"} <CalendarCheck size={18} />
      </button>
      {submitState === "sent" ? (
        <p className="form-status form-status-success" role="status">
          Mensaje enviado.
        </p>
      ) : null}
      {submitState === "error" ? (
        <p className="form-status form-status-error" role="alert">
          No se pudo enviar. Inténtalo nuevamente.
        </p>
      ) : null}
    </form>
  );
}
