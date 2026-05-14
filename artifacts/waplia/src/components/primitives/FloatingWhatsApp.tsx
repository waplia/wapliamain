import { COMPANY } from "@/data/companyInfo";

export function FloatingWhatsApp() {
  const number = COMPANY.phones[0].replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    `Hi ${COMPANY.shortName}, I'd like to discuss a project.`,
  );
  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-emerald-500/40 transition hover:scale-110"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-400/40" />
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden>
        <path d="M19.11 17.39c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14s-.7.88-.86 1.06c-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.34-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.98 4.73 4.07.66.28 1.18.45 1.58.58.66.21 1.27.18 1.74.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.16.16-1.28-.07-.12-.25-.18-.52-.32zM16.04 4C9.95 4 5 8.95 5 15.04c0 1.94.51 3.84 1.48 5.51L5 27l6.62-1.45a11.01 11.01 0 0 0 4.42.92h.01c6.09 0 11.04-4.95 11.04-11.04C27.09 8.95 22.13 4 16.04 4zm0 20.16h-.01a9.13 9.13 0 0 1-4.65-1.27l-.33-.2-3.94.87.84-3.84-.22-.34a9.07 9.07 0 0 1-1.4-4.84c0-5.03 4.1-9.13 9.14-9.13 2.44 0 4.74.95 6.46 2.68a9.06 9.06 0 0 1 2.68 6.45c0 5.03-4.1 9.13-9.14 9.13z" />
      </svg>
    </a>
  );
}
