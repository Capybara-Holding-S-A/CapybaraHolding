import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, Globe, Search, Code2, ExternalLink, MessageCircle } from "lucide-react"
import { Helmet } from "react-helmet-async"

interface Template {
    id: string
    name: string
    niche: string
    description: string
    price: number
    installmentPrice: string
    demoUrl: string
    color: string
    badge?: string
    tags: string[]
    includes: string[]
    icon: React.ReactNode
    tech: "react"
    category: string
}

const reactTemplates: Template[] = [
    {
        id: "r1",
        name: "Clínica Saúde+",
        niche: "Saúde & Bem-estar",
        description: "Landing page para clínicas com agendamento via WhatsApp e depoimentos de pacientes.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-clinica-saude-react/",
        color: "from-emerald-400 to-teal-600",
        badge: "Mais Vendido",
        tags: ["React + Vite", "WhatsApp", "SEO"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "saude",
    },
    {
        id: "r2",
        name: "Advogado Jurídico",
        niche: "Advocacia",
        description: "Site profissional para escritórios de advocacia com área de atuação e formulário de contato.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-advogado-juridico-react/",
        color: "from-slate-400 to-gray-700",
        tags: ["React + Vite", "Formulário", "SEO"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "servicos",
    },
    {
        id: "r3",
        name: "Restaurante Delivery",
        niche: "Gastronomia",
        description: "Cardápio digital com pedidos pelo WhatsApp e galeria de fotos do restaurante.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-restaurante-delivery-react/",
        color: "from-orange-400 to-red-600",
        tags: ["React + Vite", "Cardápio Digital", "WhatsApp"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "ecommerce",
    },
    {
        id: "r4",
        name: "Fotógrafo Criativo",
        niche: "Fotografia",
        description: "Portfólio elegante para fotógrafos com galeria de projetos e depoimentos.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-fotografo-criativo-react/",
        color: "from-purple-400 to-pink-600",
        tags: ["React + Vite", "Galeria", "Lightbox"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "portfolio",
    },
    {
        id: "r5",
        name: "Loja Produto Único",
        niche: "E-commerce",
        description: "Landing page para produto único com checkout integrado e contagem regressiva.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-loja-produto-unico-react/",
        color: "from-yellow-400 to-amber-600",
        badge: "Alta Conversão",
        tags: ["React + Vite", "Checkout", "Timer"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "ecommerce",
    },
    {
        id: "r6",
        name: "Agência Digital",
        niche: "Agência",
        description: "Site institucional para agências com serviços, equipe e formulário de propostas.",
        price: 1497,
        installmentPrice: "12x R$ 149",
        demoUrl: "https://vihisantos.github.io/template-agencia-empresa-react/",
        color: "from-blue-400 to-indigo-600",
        tags: ["React + Vite", "Formulário", "SEO"],
        includes: ["Hospedagem 1 ano", "Domínio .com.br", "Certificado SSL", "1 revisão"],
        icon: <Globe size={28} />,
        tech: "react",
        category: "servicos",
    },
]

function TemplateCard({ template, index }: { template: Template; index: number }) {
    const waMessage = `https://wa.me/5511937507066?text=Olá! Tenho interesse no template *${template.name}* (React Pro). Gostaria de saber mais.`

    return (
        <div
            className="group relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:bg-black/60 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(141,163,120,0.15)] flex flex-col"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className={`h-1 w-full bg-linear-to-r ${template.color} opacity-70`} />

            <div className="relative overflow-hidden">
                <div className="h-48 bg-[#0c0c0c] border-b border-white/5 p-3">
                    <div className="w-full h-full rounded-lg border border-white/10 overflow-hidden bg-[#1a1a1a] relative">
                        {/* Mockup Browser Bar */}
                        <div className="h-6 bg-[#1a1a1a] border-b border-white/5 flex items-center px-2.5 gap-1.5 shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#ff5f56]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-[#ffbd2e]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-[#27c93f]" />
                            <div className="flex-1 mx-2 h-3.5 rounded bg-white/5 flex items-center px-2">
                                <span className="text-[8px] text-white/25 truncate">{template.demoUrl.replace("https://", "")}</span>
                            </div>
                        </div>
                        {/* Mockup Content */}
                        <div className="flex-1 p-4 flex flex-col gap-3">
                            {/* Navbar mockup */}
                            <div className={`h-2 w-full rounded bg-linear-to-r ${template.color} opacity-40`} />
                            {/* Hero mockup */}
                            <div className="flex gap-3">
                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-3/4 rounded bg-white/10" />
                                    <div className="h-2 w-full rounded bg-white/5" />
                                    <div className="h-2 w-2/3 rounded bg-white/5" />
                                    <div className="h-5 w-24 rounded bg-white/10 mt-2" />
                                </div>
                                <div className={`w-16 h-16 rounded-lg bg-linear-to-br ${template.color} opacity-20 shrink-0`} />
                            </div>
                            {/* Cards mockup */}
                            <div className="grid grid-cols-3 gap-2 mt-1">
                                <div className="h-12 rounded bg-white/5 border border-white/5" />
                                <div className="h-12 rounded bg-white/5 border border-white/5" />
                                <div className="h-12 rounded bg-white/5 border border-white/5" />
                            </div>
                            {/* Footer mockup */}
                            <div className="mt-auto pt-2 border-t border-white/5 flex justify-between">
                                <div className="h-1.5 w-16 rounded bg-white/5" />
                                <div className="h-1.5 w-10 rounded bg-white/5" />
                            </div>
                        </div>
                        {/* Hover overlay */}
                        <a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
                        >
                            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                                <ExternalLink size={12} /> Ver Demo
                            </span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                    <a
                        href={template.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-white/30 hover:text-primary transition-colors flex items-center gap-1 truncate"
                    >
                        {template.demoUrl.replace("https://", "")} <ExternalLink size={8} />
                    </a>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/20 shrink-0 ml-2">
                        <Code2 size={8} />
                        React
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <div className="text-white">{template.icon}</div>
                    </div>
                    <div>
                        <span className="text-[10px] text-white/35 font-semibold uppercase tracking-widest block">{template.niche}</span>
                        <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors leading-tight">{template.name}</h3>
                    </div>
                </div>

                <p className="text-white/50 text-sm leading-relaxed mb-3 line-clamp-2">{template.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                    {template.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded-full text-[9px] font-medium bg-white/5 text-white/50 border border-white/5">
                            {tag}
                        </span>
                    ))}
                </div>

                <ul className="space-y-1.5 mb-4 flex-1">
                    {template.includes.map(item => (
                        <li key={item} className="flex items-center gap-2 text-xs text-white/50">
                            <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto space-y-2.5">
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-extrabold text-white">
                            R$ {template.price.toLocaleString('pt-BR')}
                        </span>
                        <div className="text-[10px] text-white/40 mb-0.5">ou {template.installmentPrice} no cartão</div>
                    </div>

                    <div className="flex gap-2">
                        <a
                            href={template.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium border border-white/10 text-white/60 hover:bg-white/5 hover:text-white transition-all"
                        >
                            <ExternalLink size={12} /> Demo
                        </a>
                        <a
                            href={waMessage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-bold text-xs tracking-wide transition-all duration-300 hover:shadow-lg bg-blue-500 hover:bg-blue-600 text-white"
                        >
                            <MessageCircle size={12} className="animate-pulse" />
                            Quero
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export function Catalogo() {
    const [search, setSearch] = useState("")
    const [activeCategory, setActiveCategory] = useState("all")

    const categories = [
        { id: "all", name: "Todos" },
        { id: "saude", name: "Saúde" },
        { id: "servicos", name: "Serviços" },
        { id: "ecommerce", name: "E-commerce" },
        { id: "portfolio", name: "Portfólio" },
    ]

    const filtered = activeCategory === "all"
        ? reactTemplates
        : reactTemplates.filter(t => t.category === activeCategory)

    const searched = search
        ? filtered.filter(t =>
            t.name.toLowerCase().includes(search.toLowerCase()) ||
            t.niche.toLowerCase().includes(search.toLowerCase()) ||
            t.description.toLowerCase().includes(search.toLowerCase())
        )
        : filtered

    return (
        <div className="pt-24 pb-16 min-h-screen bg-dark">
            <Helmet>
                <title>Catálogo de Templates | Capybara Holding</title>
                <meta name="description" content="Templates React premium prontos para o ar em 7 dias. Escolha o ideal para seu negócio." />
            </Helmet>

            <section className="relative pt-12 pb-24 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-dark z-[-2]"></div>
                <div className="absolute inset-0 z-[-1] opacity-60">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
                </div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <Link to="/servicos/sites-institucionais" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors font-medium">
                        <ArrowLeft size={16} />
                        Voltar
                    </Link>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        Catálogo de{" "}
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                            Templates
                        </span>
                    </h1>
                    <p className="text-lg text-white/60 mb-12 font-light">Escolha o template ideal para o seu nicho e deixe a tecnologia com a gente.</p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 max-w-2xl mx-auto">
                        <div className="relative flex-1 w-full">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                            <input
                                type="text"
                                placeholder="Buscar por nicho ou nome..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    activeCategory === cat.id
                                        ? "bg-primary text-white"
                                        : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10"
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-dark relative">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {searched.map((template, i) => (
                            <TemplateCard key={template.id} template={template} index={i} />
                        ))}
                    </div>

                    {searched.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-lg">Nenhum template nesta categoria ainda.</p>
                        </div>
                    )}

                    <div className="mt-20 text-center">
                        <p className="text-white/40 mb-6">Não encontrou o que precisa?</p>
                        <a
                            href="https://wa.me/5511937507066?text=Olá! Não encontrei o template ideal e gostaria de um projeto sob medida."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
                        >
                            <MessageCircle size={18} /> Falar com Especialista
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}