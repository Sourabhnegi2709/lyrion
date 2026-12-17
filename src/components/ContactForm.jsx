// src/components/ContactForm.jsx
import { useRef, useState } from "react";
import gsap from "gsap";
import { FaPaperPlane, FaCheckCircle } from "react-icons/fa";

const projectTypes = [
  "Commercial Film",
  "Short Film",
  "Music Video",
  "Documentary",
  "Photography",
  "Other",
];

const initial = { name: "", email: "", phone: "", type: projectTypes[0], message: "" };

const inputClass =
  "w-full rounded-xl border border-[#36454F]/25 bg-white px-5 py-4 text-black placeholder-gray-500 shadow-sm outline-none transition hover:border-[#F04C0B]/40 focus:border-[#F04C0B] focus:ring-4 focus:ring-[#F04C0B]/10";

const ContactForm = () => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const successRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.message.trim().length < 10) e.message = "Tell us a bit more (min 10 characters)";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setLoading(true);

    // Form delivery is not configured yet. Keep the UI honest until a real endpoint is connected.
    await new Promise((r) => setTimeout(r, 1500));

    setLoading(false);
    setSent(true);
    setForm(initial);
    requestAnimationFrame(() => {
      gsap.from(successRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(1.7)",
      });
    });
  };

  if (sent) {
    return (
      <div
        ref={successRef}
        className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border-2 border-[#F04C0B]/20 bg-[#FFF9F6] p-10 text-center shadow-[0_24px_70px_rgba(240,76,11,0.14)] ring-1 ring-[#F6A985]/40"
      >
        <FaCheckCircle className="text-6xl text-[#F04C0B]" />
        <h3 className="mt-6 text-3xl font-bold text-[#202124]">Enquiry Details Ready</h3>
        <p className="mt-3 max-w-sm text-gray-600">
          Your details were validated, but direct email delivery is not connected yet.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-8 rounded-full border border-[#F04C0B] px-8 py-3 font-semibold text-[#F04C0B] transition hover:bg-[#F04C0B] hover:text-white"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-5 overflow-hidden rounded-3xl border-2 border-[#F04C0B]/40 bg-[#FFF9F6] p-8 shadow-[0_30px_90px_rgba(240,76,11,0.2)] ring-4 ring-[#F04C0B]/10 lg:h-full md:p-10"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-[#F04C0B]" aria-hidden="true" />
      <div className="mb-2">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">
          Project enquiry
        </p>
        <h3 className="mt-3 text-2xl font-bold text-[#202124] md:text-3xl">
          Tell us what's on your mind
        </h3>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className={inputClass}
          />
          {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
        </div>
        <div>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className={inputClass}
          />
          {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone (optional)"
          className={inputClass}
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className={`${inputClass} appearance-none`}
        >
          {projectTypes.map((t) => (
            <option key={t} value={t} className="bg-white text-black">
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <textarea
          name="message"
          rows={6}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="mt-2 text-sm text-red-400">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#F04C0B] px-8 py-4 font-bold uppercase tracking-wider text-white transition hover:bg-[#d94008] disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
        <FaPaperPlane className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>
    </form>
  );
};

export default ContactForm;
