import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const message = encodeURIComponent("Hello Z-Bakers, I have a question about my order.");
  const waUrl = `https://wa.me/917860070444?text=${message}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-105 active:scale-95"
      aria-label="Chat with us on WhatsApp"
      data-testid="button-whatsapp"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}
