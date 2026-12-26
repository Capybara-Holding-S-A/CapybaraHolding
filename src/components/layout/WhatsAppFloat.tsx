import { MessageCircle } from "lucide-react"

const WHATSAPP_URL =
    "https://wa.me/5511937507066?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20a%20Capybara%20Holding."

export function WhatsAppFloat() {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale com a Capybara Holding pelo WhatsApp"
            title="Fale com a Capybara Holding pelo WhatsApp"
            className="fixed bottom-6 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] hover:shadow-[0_10px_30px_rgba(37,211,102,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:bottom-8 sm:right-8 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
        >
            <MessageCircle size={25} strokeWidth={2.2} aria-hidden="true" />
            <span className="hidden text-sm font-semibold sm:inline">
                Fale pelo WhatsApp
            </span>
        </a>
    )
}
