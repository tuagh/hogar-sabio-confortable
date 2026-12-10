import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () => pageHead({
    title: "Contacto",
    description: "Contacta con el equipo editorial de Hogar Eficiente para comunicar errores y sugerencias.",
    path: "/contacto",
  }),
  component: ContactPage,
});

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    setStatus("sending");
    const formData = new FormData(form);
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, String(value)));

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) throw new Error("No se pudo enviar el formulario.");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary">Inicio</Link> / <span aria-current="page">Contacto</span>
      </nav>

      <header className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">Estamos aquí para mejorar</p>
        <h1 className="mt-3 text-4xl font-extrabold text-primary sm:text-5xl">Contacto</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          ¿Has encontrado un error, un enlace roto o quieres proponernos un tema? Escríbenos mediante este formulario.
        </p>
      </header>

      <section className="mt-8 rounded-lg border border-border bg-card p-6">
        <h2 className="text-xl font-bold text-primary">Enviar un mensaje</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Este canal es para sugerencias y cuestiones relacionadas con los contenidos de Hogar Eficiente.
          No ofrecemos asesoramiento técnico individualizado.
        </p>

        <form
          name="contacto-editorial"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <input type="hidden" name="form-name" value="contacto-editorial" />

          <div className="hidden" aria-hidden="true">
            <label>
              No rellenes este campo:
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold">Nombre (opcional)</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold">Correo electrónico</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">Mensaje</label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={6}
              className="w-full resize-y rounded-md border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="contact-privacy"
              name="privacy-acknowledgement"
              type="checkbox"
              value="accepted"
              required
              className="mt-1 size-4 accent-primary"
            />
            <label htmlFor="contact-privacy" className="text-sm text-muted-foreground">
              He leído la <Link to="/privacidad" className="font-semibold text-primary underline">información de privacidad</Link>.
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Enviando…" : "Enviar mensaje"}
          </button>

          {status === "success" && (
            <p role="status" className="text-sm font-medium text-green-700">
              Tu mensaje se ha enviado correctamente. Gracias por ayudarnos a mejorar.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm font-medium text-destructive">
              No hemos podido enviar el mensaje. Inténtalo de nuevo más tarde.
            </p>
          )}
        </form>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Los datos se utilizarán para gestionar y responder a tu mensaje. El nombre es opcional; el correo y el mensaje son necesarios para poder contestar. El proveedor de alojamiento del formulario es Netlify. Consulta la <Link to="/privacidad" className="underline">política de privacidad</Link> para más información. La identidad y el canal de contacto del responsable están pendientes de completar antes de activar el formulario públicamente.
        </p>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        Para cuestiones técnicas o de seguridad relacionadas con instalaciones, consulta siempre con un profesional cualificado.
        También puedes conocer nuestro <Link to="/sobre-nosotros" className="font-semibold text-primary underline">enfoque editorial</Link>.
      </p>
    </article>
  );
}
