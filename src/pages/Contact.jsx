// src/pages/Contact.jsx
import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

import PageHero from "../components/PageHero";
import ContactInfoCard from "../components/ContactInfoCard";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import { contactInfo, heroImages } from "../components/siteData";

const socials = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

const faqs = [
  {
    q: "How soon can you start a project?",
    a: "Most projects begin within 1 to 2 weeks after the brief and scope are finalised.",
  },
  {
    q: "Do you work outside your city?",
    a: "Yes. Our crew travels across India and abroad for shoots.",
  },
  {
    q: "What does a project cost?",
    a: "It depends on scope, crew and duration. Share your idea and we will send a tailored quote.",
  },
];

const Contact = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-white text-[#202124]">
      <PageHero
        eyebrow="Contact"
        title="Let's Create Together"
        subtitle="Tell us about your idea. We would love to hear it and help bring it to life."
        image={heroImages.contact}
        theme="peach"
      />

      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          {/* left: info */}
          <Reveal stagger={0.12} x={-40} y={0} className="space-y-5 lg:col-span-2">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">
                Get in touch
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                We'd love to hear from you
              </h2>
              <p className="mt-4 text-gray-600">
                Have a project, a collaboration or just a question? Reach out using
                the details below or fill in the form.
              </p>
            </div>

            <ContactInfoCard icon={FaEnvelope} title="Email">
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-[#F04C0B]">
                {contactInfo.email}
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon={FaPhoneAlt} title="Phone">
              <a href={`tel:${contactInfo.phone}`} className="transition-colors hover:text-[#F04C0B]">
                {contactInfo.phone}
              </a>
            </ContactInfoCard>
            <ContactInfoCard icon={FaMapMarkerAlt} title="Studio">
              {contactInfo.address}
            </ContactInfoCard>
            <ContactInfoCard icon={FaClock} title="Working Hours">
              {contactInfo.hours}
            </ContactInfoCard>

            <div className="flex gap-3 pt-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#000]/20 text-[#36454F] transition hover:-translate-y-1 hover:border-[#F04C0B] hover:bg-[#F04C0B] hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>

          {/* right: form */}
          <Reveal x={40} y={0} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="px-6 pb-28">
        <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#F6A985]/50 shadow-lg">
          <iframe
            title="Lyrion Studio location"
            src="https://www.google.com/maps?q=New+Delhi&output=embed"
            className="h-[420px] w-full"
            loading="lazy"
          />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-[#FFF1E8] px-6 py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#000]">
              FAQ
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Quick Answers</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f, index) => {
              const isOpen = openFaq === index;
              const answerId = `contact-faq-answer-${index}`;

              return (
                <article
                  key={f.q}
                  className="rounded-2xl text-black border border-[#F6A985]/40 bg-white p-6 transition hover:border-[#F04C0B]/60"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenFaq((current) => (current === index ? null : index))
                    }
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-lg font-semibold">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F04C0B]/10 text-lg font-semibold text-[#F04C0B]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div id={answerId} hidden={!isOpen}>
                    <p className="mt-3 pr-12 text-gray-600">{f.a}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
