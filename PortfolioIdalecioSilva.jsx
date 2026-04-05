import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioIdalecioSilva() {
  const baseBookingUrl = "https://calendar.app.google/Deket7Pm6i9pwiTt8";

  // Meeting form state
  const [meetingType, setMeetingType] = useState("Auditoria");
  const [formData, setFormData] = useState({ name: "", email: "", company: "", objective: "" });

  // Build booking URL with pre-qualification context as UTM/notes params
  const bookingUrl = `${baseBookingUrl}?text=${encodeURIComponent(
    `Tipo: ${meetingType} | Nome: ${formData.name} | Empresa: ${formData.company} | Objectivo: ${formData.objective}`
  )}`;

  // Carousel images — replace with your own public paths or imports
  const images = [
    "https://placehold.co/800x400/0f172a/22d3ee?text=GRC",
    "https://placehold.co/800x400/0f172a/22d3ee?text=ISO+27001",
    "https://placehold.co/800x400/0f172a/22d3ee?text=Auditoria",
  ];

  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const services = [
    {
      title: "Implementação de SGSI (ISO 27001)",
      description: "Implementação completa de SGSI com foco em auditoria e certificação.",
    },
    {
      title: "Governance, Risk & Compliance",
      description: "Modelos de governação, risco e conformidade alinhados ao negócio.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 py-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl font-bold">Governance, Risk & Compliance</h1>
          <h3 className="mt-3 text-xl text-slate-300">Segurança da informação e cibersegurança</h3>

          <p className="mt-6 text-slate-400">
            Especialista em GRC, implementação de SGSI e auditoria. Ajudo organizações a estruturar
            segurança com foco real em execução.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href={baseBookingUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold"
            >
              Agendar reunião
            </a>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative h-[400px] rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={carouselIndex}
              src={images[carouselIndex]}
              alt="carousel"
              className="absolute w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold">Serviços</h2>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {services.map((s) => (
            <div key={s.title} className="p-6 bg-slate-900 rounded-2xl">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-slate-400 mt-2">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING WITH PRE-QUALIFICATION */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10">

        {/* Pre-qualification form */}
        <div className="bg-slate-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold">Pré-qualificação</h2>

          <div className="mt-6 space-y-4">
            <select
              className="w-full p-3 rounded-lg bg-slate-800"
              value={meetingType}
              onChange={(e) => setMeetingType(e.target.value)}
            >
              <option>Auditoria</option>
              <option>Implementação SGSI</option>
              <option>Advisory</option>
            </select>

            <input
              placeholder="Nome"
              className="w-full p-3 rounded-lg bg-slate-800"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />

            <input
              placeholder="Email"
              type="email"
              className="w-full p-3 rounded-lg bg-slate-800"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />

            <input
              placeholder="Empresa"
              className="w-full p-3 rounded-lg bg-slate-800"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />

            <textarea
              placeholder="Objectivo da reunião"
              className="w-full p-3 rounded-lg bg-slate-800"
              value={formData.objective}
              onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
            />

            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-cyan-400 text-black py-3 rounded-xl font-semibold"
            >
              Continuar para agendamento
            </a>
          </div>
        </div>

        {/* Booking CTA — replaces iframe (Google Calendar blocks embedding) */}
        <div className="bg-slate-900 rounded-2xl p-8 flex flex-col justify-center items-center gap-6 text-center">
          <h2 className="text-2xl font-semibold">Pronto para agendar?</h2>
          <p className="text-slate-400">
            Preencha o formulário ao lado e clique em continuar para escolher data e hora
            diretamente no Google Calendar.
          </p>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold text-lg"
          >
            Abrir calendário
          </a>
        </div>

      </section>

    </div>
  );
}
