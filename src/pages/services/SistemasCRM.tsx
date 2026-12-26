import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { GalaxyButton } from "@/components/ui/premium/GalaxyButton"
import { TiltCard } from "@/components/ui/premium/TiltCard"
import { GlassCard } from "@/components/ui/GlassCard"
import { Link } from "react-router-dom"
import {
    ArrowLeft,
    Database,
    Lock,
    Smartphone,
    Zap,
    FileSpreadsheet,
    AlertTriangle,
    ShieldAlert,
    BarChart3,
    LayoutDashboard,
    Code2,
    TerminalSquare,
    DatabaseZap,
    Cloud
} from "lucide-react"
import { Helmet } from "react-helmet-async"

export function SistemasCRM() {
    return (
        <div className="min-h-screen bg-bg selection:bg-primary/20">
            <Helmet>
                <title>Sistemas & CRMs | Capybara Holding</title>
                <meta name="description" content="Desenvolvimento de sistemas sob medida e CRMs (Vue, Node, Python) para automação B2B. Segurança de dados e implantação cloud." />
            </Helmet>

            {/* Hero Section */}
            <section className="relative pt-36 pb-32 overflow-hidden border-b border-white/5 bg-dark">
                {/* Backgrounds in natural DOM order without negative z-indexes which get clipped by the root bg */}
                <div className="absolute inset-0 opacity-60">
                    <GlowingBackground />
                </div>

                {/* Vignette effect */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(58,63,58,0.8)_100%)] pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <ScrollFadeIn>
                        <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors font-medium">
                            <ArrowLeft size={16} />
                            Voltar para a Home
                        </Link>
                        <br />
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md shadow-2xl">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                            <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">Sistemas & CRMs (B2B Enterprise)</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight drop-shadow-lg">
                            Automação Sob Medida para <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-accent to-primary animate-gradient bg-300%">
                                Escalar suas Operações
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                            Substituímos o caos de dezenas de planilhas por sistemas web seguros e sob medida (CRMs, ERPs, Dashboards Financeiros) que conversam diretamente com <strong className="text-white/90 font-medium">as regras exclusivas</strong> do seu negócio.
                        </p>
                        <GalaxyButton
                            text="Agendar Reunião Técnica (Free)"
                            href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20falar%20sobre%20o%20desenvolvimento%20de%20um%20Sistema%20Customizado."
                            className="mx-auto transform hover:scale-105 transition-transform"
                        />
                    </ScrollFadeIn>
                </div>
            </section>

            {/* Problema: A Era das Planilhas Acabou (Darker/High Contrast Theme) */}
            <section className="py-32 bg-section-alt relative overflow-hidden">
                <div className="absolute -left-40 top-20 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <ScrollFadeIn className="lg:w-5/12">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-100/50 border border-red-200 text-red-700 mb-6 text-sm font-bold uppercase tracking-wider">
                                <AlertTriangle size={16} /> O Problema
                            </div>
                            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-dark">
                                Sua empresa cresceu. <br />
                                <span className="text-red-600/90 relative">
                                    Suas planilhas não.
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-red-600/20" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" /></svg>
                                </span>
                            </h2>
                            <p className="text-lg text-text-muted mb-8 leading-relaxed">
                                Controlar estoque, vendas, contratos e comissões através de dezenas de guias de Excel compartilhadas no WhatsApp é a <strong>receita certa para o vazamento de dados corporativos e perda de dinheiro.</strong>
                            </p>

                            <div className="space-y-4">
                                {[
                                    { icon: FileSpreadsheet, text: "Dados duplicados ou perdidos diariamente." },
                                    { icon: BarChart3, text: "Falta de visão gerencial em tempo real (Dashboards cegos)." },
                                    { icon: ShieldAlert, text: "Sem controle granular sobre o que cada funcionário pode acessar." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start p-4 rounded-xl bg-white border border-black/5 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                            <item.icon className="w-5 h-5 text-red-500" />
                                        </div>
                                        <p className="text-dark font-medium mt-2">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                        </ScrollFadeIn>

                        <ScrollFadeIn delay={0.2} className="lg:w-7/12 w-full">
                            <TiltCard>
                                <GlassCard dark className="border-white/10 bg-dark shadow-2xl overflow-hidden p-0">
                                    {/* Decorative header */}
                                    <div className="h-2 w-full bg-linear-to-r from-primary via-accent to-primary"></div>
                                    <div className="p-10">
                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/20 border border-primary/30 text-primary-200 mb-6 text-sm font-bold uppercase tracking-wider">
                                            <Zap size={16} /> A Solução
                                        </div>
                                        <h3 className="text-3xl font-bold mb-10 text-white tracking-tight">Construímos o seu Software Exclusivo</h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                            {[
                                                { icon: LayoutDashboard, title: "Dashboards", desc: "Gráficos lindos e precisos em tempo real do seu faturamento e KPIs." },
                                                { icon: Lock, title: "Controle de Acesso", desc: "Níveis de permissão seguros e criptografados (Admin, Vendedor, Gerente)." },
                                                { icon: Database, title: "APIs e Integrações", desc: "Conectamos seu sistema com Asaas, Stripe, WhatsApp e Nota Fiscal Eletrônica." },
                                                { icon: Smartphone, title: "Mobile Ready", desc: "Acesse e gerencie toda sua operação do seu celular de qualquer lugar do mundo." }
                                            ].map((feat, i) => (
                                                <div key={i} className="flex gap-4 group">
                                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors">
                                                        <feat.icon className="w-6 h-6 text-primary" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white mb-1">{feat.title}</h4>
                                                        <p className="text-sm text-white/60 leading-relaxed">{feat.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Abstract glow inside card */}
                                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                                </GlassCard>
                            </TiltCard>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* Stack Tecnológico */}
            <section className="py-32 bg-dark relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(141,163,120,0.1)_0%,transparent_70%)] pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-6xl text-center relative z-10">
                    <ScrollFadeIn>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">Tecnologia de Nível Enterprise</h2>
                        <p className="text-xl text-white/60 mb-16 max-w-2xl mx-auto font-light">Usamos exatamente as mesmas linguagens e arquiteturas que escalam as maiores empresas de tecnologia do mundo.</p>
                    </ScrollFadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "React / Next.js", area: "Frontend Rápido", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", hoverBorder: "hover:border-blue-400/50", glow: "bg-blue-500/20", icon: <Code2 className="w-8 h-8 text-blue-400" /> },
                            { name: "Node.js / Python", area: "Backend Escalável", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", hoverBorder: "hover:border-green-400/50", glow: "bg-green-500/20", icon: <TerminalSquare className="w-8 h-8 text-green-400" /> },
                            { name: "PostgreSQL", area: "Banco Seguro", color: "text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20", hoverBorder: "hover:border-sky-400/50", glow: "bg-sky-500/20", icon: <DatabaseZap className="w-8 h-8 text-sky-400" /> },
                            { name: "AWS / Vercel", area: "Infra Cloud", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", hoverBorder: "hover:border-orange-400/50", glow: "bg-orange-500/20", icon: <Cloud className="w-8 h-8 text-orange-400" /> }
                        ].map((tech, i) => (
                            <ScrollFadeIn key={i} delay={i * 0.1}>
                                <div className={`group p-8 bg-black/40 backdrop-blur-xl border ${tech.border} rounded-3xl flex flex-col items-center justify-center h-full hover:shadow-[0_0_40px_rgba(0,0,0,0.4)] transition-all duration-500 ${tech.hoverBorder} relative overflow-hidden`}>
                                    {/* Subtle gradient flare on hover */}
                                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${tech.glow} blur-3xl rounded-full scale-150 pointer-events-none`}></div>

                                    <div className={`relative z-10 w-16 h-16 rounded-2xl ${tech.bg} border ${tech.border} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:${tech.hoverBorder}`}>
                                        {tech.icon}
                                    </div>
                                    <h4 className={`relative z-10 text-xl font-bold mb-2 text-white group-hover:${tech.color} transition-colors drop-shadow-sm`}>{tech.name}</h4>
                                    <span className={`relative z-10 text-sm font-medium ${tech.color} opacity-80 group-hover:opacity-100 transition-opacity`}>{tech.area}</span>
                                </div>
                            </ScrollFadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-dark relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(141,163,120,0.15)_0%,transparent_70%)]"></div>
                <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
                    <ScrollFadeIn>
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white tracking-tight">Pronto para digitalizar o núcleo da sua empresa?</h2>
                        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">Agende uma reunião técnica gratuita com nossos arquitetos de software para mapearmos o fluxo ideal do seu novo sistema.</p>
                        <GalaxyButton
                            text="Solicitar Orçamento do Sistema"
                            href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20agendar%20uma%20call%20técnica%20sobre%20Sistemas%20sob%20medida."
                            className="mx-auto transform scale-110"
                        />
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
