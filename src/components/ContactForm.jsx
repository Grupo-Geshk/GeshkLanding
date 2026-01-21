// src/components/ContactForm.jsx
import { useState } from "react";
import { useI18n } from "@/providers/I18nProvider";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

export default function ContactForm() {
  const { t } = useI18n();

  // i18n helpers (con fallback por si falta alguna key)
  const F = {
    title: t("contact.form.title") || t("contact.hero.title") || "Cuéntanos tu idea",
    subtitle:
      t("contact.form.subtitle") ||
      t("contact.hero.tagline") ||
      "Completa el formulario y nos pondremos en contacto contigo lo antes posible.",
    nameLabel: t("contact.form.name.label") || "Nombre",
    namePh: t("contact.form.name.placeholder") || "Tu nombre completo",
    emailLabel: t("contact.form.email.label") || "Correo",
    emailPh: t("contact.form.email.placeholder") || "tucorreo@ejemplo.com",
    subjectLabel: t("contact.form.subject.label") || "Asunto",
    subjectPh: t("contact.form.subject.placeholder") || "¿Sobre qué quieres hablar?",
    messageLabel: t("contact.form.message.label") || "Mensaje",
    messagePh: t("contact.form.message.placeholder") || "Escribe tu mensaje aquí…",
    submit: t("contact.form.submit") || "Enviar mensaje",
    success: t("contact.form.success") || "¡Gracias por contactarnos! Te responderemos pronto.",
    errorGeneric: t("contact.form.error") || "No se pudo enviar. Inténtalo más tarde.",
  };

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ name: "", email: "", subject: "", message: "" });

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  // Helper para Netlify Forms (x-www-form-urlencoded)
  const encode = (values) =>
    Object.keys(values)
      .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(values[key] ?? ""))
      .join("&");

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { "form-name": "contact", ...data };

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(payload),
      });

      if (!res.ok) throw new Error("Network");
      toast.success(F.success);
      setData({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error(F.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  const baseInput =
    "w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--input))] text-[hsl(var(--foreground))] " +
    "px-3 py-2 text-sm placeholder:text-[hsl(var(--muted-foreground))] transition " +
    "focus:outline-none focus:ring-2 focus:ring-emerald-500 hover:border-emerald-400";

  return (
    <form
      onSubmit={onSubmit}
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="bg-[hsl(var(--card))] shadow-lg rounded-2xl p-6 md:p-8 space-y-6"
      aria-label={F.title}
    >
      {/* Requeridos por Netlify */}
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot anti-bots */}
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      {/* Encabezado del formulario */}
      <div className="md:text-left text-center">
        <h3 className="text-xl font-bold text-[hsl(var(--foreground))]">{F.title}</h3>
        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{F.subtitle}</p>
      </div>

      {/* Nombre / Correo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
            {F.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            value={data.name}
            onChange={onChange}
            required
            className={baseInput}
            placeholder={F.namePh}
            autoComplete="name"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
            {F.emailLabel}
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={data.email}
            onChange={onChange}
            required
            className={baseInput}
            placeholder={F.emailPh}
            autoComplete="email"
          />
        </div>
      </div>

      {/* Asunto */}
      <div className="flex flex-col gap-1">
        <label htmlFor="subject" className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
          {F.subjectLabel}
        </label>
        <input
          id="subject"
          name="subject"
          value={data.subject}
          onChange={onChange}
          required
          className={baseInput}
          placeholder={F.subjectPh}
        />
      </div>

      {/* Mensaje */}
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
          {F.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          value={data.message}
          onChange={onChange}
          rows={6}
          required
          className={`${baseInput} resize-none leading-relaxed`}
          placeholder={F.messagePh}
        />
      </div>

      {/* Botón */}
      <button
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 w-full rounded-lg
                   bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 font-semibold text-white
                   shadow-md hover:shadow-xl hover:scale-[1.02] transition
                   disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {loading ? t("common.sending") || "Enviando..." : `${F.submit} ✉️`}
      </button>
    </form>
  );
}
