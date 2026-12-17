// src/pages/Contact.jsx
import { useState } from "react";
import {
  FaEnvelope,
  FaGlobeAsia,
  FaClock,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import { contactInfo, heroImages } from "../components/siteData";
import Seo from "../components/Seo";

const socials = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/prince_dop07",
    label: "Instagram",
  },
  {
    icon: FaYoutube,
    href: "https://www.youtube.com/@Princecinematographr",
    label: "Youtube",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/prince-s-singh-a9b2212b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    label: "LinkedIn",
  },
];

const contactDetails = [
  {
    icon: FaEnvelope,
    title: "Email",
    content: (
      <a
        href={`mailto:${contactInfo.email}`}
        className="transition-colors hover:text-[#F04C0B]"
      >
        {contactInfo.email}
      </a>
    ),
  },
  { icon: FaGlobeAsia, title: "Coverage", content: contactInfo.coverage },
  { icon: FaClock, title: "Working Hours", content: contactInfo.hours },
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
    <>
      <Seo
        title="Contact | Lyrion Frame Art"
        description="Get in touch with Lyrion Frame Art to discuss your next brand film, commercial production, or visual campaign."
      />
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
            <div className="space-y-4 rounded-3xl border border-[#F6A985]/60 bg-gradient-to-br from-[#FFF1E8] via-[#FFF9F6] to-white p-5 shadow-sm sm:p-6 lg:col-span-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">
                  Get in touch
                </p>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                  We'd love to hear from you
                </h2>
                <p className="mt-4 text-gray-600">
                  Have a project, a collaboration or just a question? Reach out
                  using the details below or fill in the form.
                </p>
              </div>

              <div className="rounded-2xl bg-[#202124] p-4 text-white shadow-[0_16px_40px_rgba(32,33,36,0.14)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F6A985]">
                      Stay connected
                    </p>
                    <p className="mt-1 text-xs text-white/70">
                      Follow our latest stories.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {socials.map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit Lyrion on ${label}`}
                        title={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-[#F04C0B] hover:bg-[#F04C0B]"
                      >
                        <Icon aria-hidden="true" className="text-base" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {contactDetails.map(({ icon: Icon, title, content }) => (
                  <div
                    key={title}
                    className="min-w-0 rounded-2xl border border-[#F6A985]/40 bg-white/90 p-3 shadow-sm sm:p-4"
                  >
                    <div className="flex items-center gap-2 text-[#F04C0B]">
                      <Icon aria-hidden="true" className="shrink-0" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                        {title}
                      </h3>
                    </div>
                    <div className="mt-2 break-words text-sm leading-snug text-[#202124]">
                      {content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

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
              title="Lyrion Frame Art service area"
              src="https://www.google.com/maps?q=India&output=embed"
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
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                Quick Answers
              </h2>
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
                        setOpenFaq((current) =>
                          current === index ? null : index,
                        )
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
    </>
  );
};

export default Contact;
