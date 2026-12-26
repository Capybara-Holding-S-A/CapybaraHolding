import { useState } from "react"
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { Link } from "react-router-dom"
import { ArrowLeft, Building2, User, Briefcase, DollarSign, MessageCircle } from "lucide-react"
import { Helmet } from "react-helmet-async"
import { Button } from "@/components/ui/button"

const PROJECT_TYPES = [
    "Site Institucional",
    "Portfólio Profissional",
    "Sistema / CRM Customizado",
    "Landing Page de Vendas",
    "Outro / Não sei ainda",
]

const BUDGETS = [
    "Até R$ 2.000",
    "R$ 2.000 – R$ 5.000",
    "R$ 5.000 – R$ 15.000",
    "R$ 15.000 – R$ 30.000",
    "Acima de R$ 30.000",
    "Ainda não definido",
]

export function Contato() {
    const [form, setForm] = useState({
        name: "",
        company: "",
        projectType: "",
        budget: "",
    })

    function handleChange(field: string, value: string) {
        setForm((prev) => ({ ...prev, [field]: value }))
    }

    function buildWhatsAppLink() {
        const lines = [
            `Olá! Vim pelo site da Capybara Holding e gostaria de solicitar um orçamento.`,
            ``,
            `*Nome:* ${form.name || "—"}`,
            `*Empresa:* ${form.company || "—"}`,
            `*Tipo de Projeto:* ${form.projectType || "—"}`,
            `*Orçamento estimado:* ${form.budget || "—"}`,
        ]
        const text = encodeURIComponent(lines.join("\n"))
        return `https://wa.me/5511937507066?text=${text}`
    }

    const isValid = form.name.trim().length > 2 && form.projectType !== ""

    return (
        <div className="pt-24 pb-16 min-h-screen bg-dark">
            <Helmet>
                <title>Solicitar Orçamento | Capybara Holding</title>
                <meta name="description" content="Solicite um orçamento personalizado para seu projeto digital. Sites, sistemas e portfólios. Resposta rápida via WhatsApp." />
            </Helmet>

            <section className="relative pt-12 pb-24 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-dark z-[-2]"></div>
                <div className="absolute inset-0 z-[-1] opacity-60"><GlowingBackground /></div>
                {/* Vignette effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(58,63,58,0.8)_100%)] pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-3xl relative z-10 text-center">
                    <ScrollFadeIn>
                        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors font-medium">
                            <ArrowLeft size={16} />
                            Voltar para a Home
                        </Link>
                        <br />
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
                            <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">Resposta em até 2h úteis</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Vamos construir algo <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                                extraordinário juntos.
                            </span>
                        </h1>
                        <p className="text-lg text-white/70 max-w-xl mx-auto">
                            Preencha os campos abaixo — quanto mais detalhes, mais preciso será nosso orçamento. Em seguida, enviaremos a proposta diretamente pelo WhatsApp.
                        </p>
                    </ScrollFadeIn>
                </div>
            </section>

            <section className="py-24 bg-dark relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[80%] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-2xl relative z-10">
                    <ScrollFadeIn>
                        <div className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] p-8 md:p-12 space-y-10 relative overflow-hidden group">
                            {/* Subtle inner highlight */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[50px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>

                            {/* Name */}
                            <div className="relative z-10">
                                <label className="flex items-center gap-2 text-xs font-bold text-white/80 mb-3 uppercase tracking-widest">
                                    <User size={14} className="text-primary" />
                                    Seu nome *
                                </label>
                                <input
                                    id="input-name"
                                    type="text"
                                    placeholder="Ex: Vitor Santos"
                                    value={form.name}
                                    onChange={(e) => handleChange("name", e.target.value)}
                                    className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent focus:bg-white/10 transition-all text-white placeholder-white/20 shadow-inner"
                                />
                            </div>

                            {/* Company */}
                            <div className="relative z-10">
                                <label className="flex items-center gap-2 text-xs font-bold text-white/80 mb-3 uppercase tracking-widest">
                                    <Building2 size={14} className="text-primary" />
                                    Empresa / Negócio
                                </label>
                                <input
                                    id="input-company"
                                    type="text"
                                    placeholder="Ex: Clínica Odonto (opcional)"
                                    value={form.company}
                                    onChange={(e) => handleChange("company", e.target.value)}
                                    className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent focus:bg-white/10 transition-all text-white placeholder-white/20 shadow-inner"
                                />
                            </div>

                            {/* Project Type */}
                            <div className="relative z-10">
                                <label className="flex items-center gap-2 text-xs font-bold text-white/80 mb-4 uppercase tracking-widest">
                                    <Briefcase size={14} className="text-primary" />
                                    Qual tipo de projeto? *
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {PROJECT_TYPES.map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => handleChange("projectType", type)}
                                            className={`px-5 py-4 rounded-xl border text-sm font-medium text-left transition-all duration-300 ${form.projectType === type
                                                ? "border-primary/50 bg-primary/20 text-primary-100 shadow-[0_0_15px_rgba(141,163,120,0.15)]"
                                                : "border-white/5 bg-white/5 text-white/50 hover:border-white/20 hover:text-white hover:bg-white/10"
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Budget */}
                            <div className="relative z-10">
                                <label className="flex items-center gap-2 text-xs font-bold text-white/80 mb-4 uppercase tracking-widest">
                                    <DollarSign size={14} className="text-primary" />
                                    Orçamento estimado
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {BUDGETS.map((b) => (
                                        <button
                                            key={b}
                                            type="button"
                                            onClick={() => handleChange("budget", b)}
                                            className={`px-5 py-4 rounded-xl border text-sm font-medium text-left transition-all duration-300 ${form.budget === b
                                                ? "border-primary/50 bg-primary/20 text-primary-100 shadow-[0_0_15px_rgba(141,163,120,0.15)]"
                                                : "border-white/5 bg-white/5 text-white/50 hover:border-white/20 hover:text-white hover:bg-white/10"
                                                }`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="pt-8 mt-4 border-t border-white/10 relative z-10">
                                <p className="text-xs text-white/40 mb-6 text-center leading-relaxed font-light">
                                    Ao continuar, você será redirecionado ao WhatsApp com sua solicitação pré-preenchida.<br className="hidden sm:block" />
                                    Nenhum dado sensível é armazenado em nosso banco de dados.
                                </p>
                                <Button
                                    asChild
                                    size="lg"
                                    className={`w-full text-base py-7 gap-3 shadow-2xl transition-all duration-500 rounded-xl font-bold uppercase tracking-wider ${isValid ? 'bg-primary hover:bg-primary-600 text-dark hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(141,163,120,0.4)]' : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed hover:bg-white/5'}`}
                                    disabled={!isValid}
                                >
                                    <a
                                        href={buildWhatsAppLink()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-disabled={!isValid}
                                        style={{ pointerEvents: isValid ? "auto" : "none", opacity: isValid ? 1 : 0.8 }}
                                    >
                                        <MessageCircle size={20} className={isValid ? "animate-pulse" : ""} />
                                        Enviar Solicitação pelo WhatsApp
                                    </a>
                                </Button>
                                {!isValid && (
                                    <div className="flex justify-center mt-4">
                                        <span className="text-xs text-red-400/80 bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20">
                                            Preencha seu nome e selecione o tipo para continuar
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
