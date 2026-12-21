import type { ViewModel } from "../types";

/* floating WhatsApp */
export default function WhatsappFloat({ v }: { v: ViewModel }) {
  return (
    <a
      href="https://wa.me/918080510055"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="es-wa"
      style={{
        position: "fixed",
        right: "22px",
        bottom: "22px",
        zIndex: "40",
        width: "56px",
        height: "56px",
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 12px 30px rgba(37,211,102,0.38)",
      }}
    >
      <svg width="30" height="30" viewBox="0 0 32 32" fill="#FFFFFF" aria-hidden="true">
        <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3.6 29l6.4-1.7c2 1.1 4.2 1.6 6 1.6 7.2 0 13-5.7 13-12.8C29 8.7 23.2 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-3.8 1 1-3.7-.3-.4a10.4 10.4 0 0 1-1.6-5.7C5.5 10 10.2 5.4 16 5.4S26.5 10 26.5 15.8 21.8 26.4 16 26.4zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
      </svg>
    </a>
  );
}
