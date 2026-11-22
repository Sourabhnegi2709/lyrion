// src/components/ContactInfoCard.jsx
const ContactInfoCard = ({ icon: Icon, title, children }) => (
  <div className="group flex items-start gap-5 rounded-2xl border border-[#F6A985]/40 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-1 hover:border-[#F04C0B]/60 hover:shadow-md">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F04C0B]/10 text-xl text-[#F04C0B] transition group-hover:bg-[#F04C0B] group-hover:text-white">
      <Icon />
    </div>
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-600">
        {title}
      </h4>
      <div className="mt-1 text-lg text-[#202124]">{children}</div>
    </div>
  </div>
);

export default ContactInfoCard;
