import { WHATSAPP_URL } from "@/lib/contact";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with 254Vintage Audio on WhatsApp"
    className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 lg:bottom-6 lg:right-6"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.2l1.1-4.2A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.1.4.1.7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.8-1c.2-.2.4-.3.7-.2l1.8.8c.3.1.4.3.4.5 0 .8-.4 1.5-1.1 1.9-.6.4-1.4.5-2.1.2-1-.3-2.3-1-3.6-2.3-1.3-1.3-2.1-2.6-2.3-3.6-.2-.7 0-1.5.8-2.2Z"
        fill="currentColor"
      />
    </svg>
  </a>
);

export default WhatsAppButton;
