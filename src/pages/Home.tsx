import { ArrowRight, Shield, Zap, Layout, BarChart3, Users, Clapperboard, Share2, Code2 } from "lucide-react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/GlassCard"
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { GalaxyButton } from "@/components/ui/premium/GalaxyButton"
import { Marquee } from "@/components/ui/premium/Marquee"
import { TiltCard } from "@/components/ui/premium/TiltCard"

export function Home() {
    return (
        <>
            <Helmet>
                <title>Capybara Holding | Fábrica de Software Premium para B2B</title>
                <meta name="description" content="Desenvolvemos sites, portfólios, sistemas CRM e soluções digitais de alto desempenho para empresas B2B em São Paulo e todo o Brasil. Trabalho via contrato com assinatura digital .gov.br." />
            </Helmet>
            {/* HERO SECTION */}
            <section className="relative min-h-[90vh] flex items-center pt-36 pb-16 overflow-hidden">
                <GlowingBackground />

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-4xl">
                        <ScrollFadeIn yOffset={40}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 shadow-sm mb-6 backdrop-blur-md">
                                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                                <span className="text-sm font-semibold tracking-wide text-white/90">SÓCIO-TECNOLÓGICO PARA B2B & AUTÔNOMOS</span>
                            </div>
                        </ScrollFadeIn>

                        <ScrollFadeIn delay={0.1} yOffset={40}>
                            <h1 className="text-5xl md:text-7xl font-sans font-bold text-white leading-[1.1] mb-6 tracking-tight">
                                A vitrine digital perfeita para <br />
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                                    você faturar muito mais.
                                </span>
                            </h1>
                        </ScrollFadeIn>

                        <ScrollFadeIn delay={0.2} yOffset={40}>
                            <p className="text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
                                Esqueça a dor de cabeça técnica. Nós planejamos, desenhamos e programamos tudo. De <strong>Portfólios Profissionais</strong> impecáveis até <strong>Sites Institucionais</strong> e <strong>Sistemas Customizados</strong> que automatizam seu negócio.
                            </p>
                        </ScrollFadeIn>

                        <ScrollFadeIn delay={0.3} yOffset={40}>
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <GalaxyButton
                                    text="Fazer Orçamento (WhatsApp)"
                                    href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20fazer%20um%20orçamento%20para%20o%20meu%20projeto!"
                                />
                                <Button variant="outline" size="lg" asChild className="border-white/20 text-white hover:bg-white/10">
                                    <a href="#solucoes">Ver Serviços Inclusos</a>
                                </Button>
                            </div>
                        </ScrollFadeIn>
                    </div>

                    <ScrollFadeIn delay={0.5} yOffset={50} className="mt-16">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-sm">
                            <div>
                                <div className="text-3xl font-bold text-primary mb-1">Design</div>
                                <div className="text-sm text-white/50 font-medium uppercase tracking-wide">Focado em Conversão</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary mb-1">Código</div>
                                <div className="text-sm text-white/50 font-medium uppercase tracking-wide">Sob Medida & Limpo</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary mb-1">Suporte</div>
                                <div className="text-sm text-white/50 font-medium uppercase tracking-wide">Técnico Direto</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                                <div className="text-sm text-white/50 font-medium uppercase tracking-wide">Zero Dores de Cabeça</div>
                            </div>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>

            {/* MARQUEE SECTION */}
            <Marquee
                items={["REACT", "NODE.JS", "TYPESCRIPT", "UI/UX DESIGN", "NEXT.JS", "TAILWIND CSS", "PRISMA", "AWS"]}
                speed="normal"
            />

            {/* SOBRE SECTION */}
            <section id="sobre" className="py-24 bg-white relative">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <ScrollFadeIn>
                                <h2 className="text-4xl font-bold mb-6 text-text">Uma fundação baseada em <span className="text-primary">resultados e solidez</span>.</h2>
                                <p className="text-lg text-text-muted mb-6 leading-relaxed">
                                    A Capybara Holding nasceu da visão de que negócios digitais precisam de infraestruturas
                                    resilientes e estéticas para faturar mais. Inspirados pela solidez na natureza,
                                    construímos sistemas que transmitem segurança, credibilidade e muita fluidez.
                                </p>
                                <p className="text-lg text-text-muted leading-relaxed">
                                    Não fornecemos apenas código; somos verdadeiros parceiros de crescimento que estruturam,
                                    desenvolvem e impulsionam projetos com excelência estética, focados na dor do seu cliente.
                                </p>
                            </ScrollFadeIn>
                        </div>

                        <div className="lg:w-1/2 w-full">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <ScrollFadeIn delay={0.1}>
                                    <div className="bg-bg p-8 rounded-2xl border border-primary/10">
                                        <Shield className="text-primary mb-4" size={32} />
                                        <h3 className="text-xl font-bold mb-2">Missão</h3>
                                        <p className="text-text-muted">
                                            Desenvolver softwares e sites imersivos que unem design de alta conversão, performance e solidez estratégica.
                                        </p>
                                    </div>
                                </ScrollFadeIn>
                                <ScrollFadeIn delay={0.2} className="sm:mt-12">
                                    <div className="bg-bg p-8 rounded-2xl border border-primary/10">
                                        <Zap className="text-accent mb-4" size={32} />
                                        <h3 className="text-xl font-bold mb-2">Visão</h3>
                                        <p className="text-text-muted">
                                            Ser a fábrica de software referência em sofisticação técnica, agilidade e excelência na entrega de produtos digitais.
                                        </p>
                                    </div>
                                </ScrollFadeIn>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SOLUCOES SECTION */}
            <section id="solucoes" className="py-24 bg-bg relative overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] pointer-events-none opacity-50"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none opacity-50"></div>
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <ScrollFadeIn>
                            <h2 className="text-4xl font-bold mb-4 text-text">Nosso Portfólio de Serviços</h2>
                            <p className="text-lg text-text-muted">
                                Descubra como a Capybara Holding pode profissionalizar sua presença
                                digital com estruturas pensadas para converter e automatizar.
                            </p>
                        </ScrollFadeIn>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Sites Institucionais (Bento: Span 2 cols horizontally) */}
                        <ScrollFadeIn delay={0.1} className="md:col-span-2">
                            <Link to="/servicos/sites-institucionais" className="block h-full group">
                                <TiltCard>
                                    <GlassCard gradientContent className="h-full flex flex-col justify-between border-transparent group-hover:border-primary/30 transition-colors">
                                        <div>
                                            <div className="w-16 h-16 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-primary/10 mb-6 group-hover:scale-110 transition-transform">
                                                <Layout className="text-primary" size={28} />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Sites Institucionais</h3>
                                            <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">Presença Digital Que Vende</p>
                                            <p className="text-text-muted mb-6 leading-relaxed">
                                                Seu site não deve ser apenas um folheto online; ele deve ser o seu melhor vendedor. Construímos sites ultrarrápidos, focados em capturar orçamentos pelo WhatsApp e ranquear no Google.
                                            </p>
                                        </div>
                                        <div className="mt-auto pt-6 flex items-center justify-between border-t border-black/5">
                                            <ul className="space-y-3">
                                                <li className="flex items-center text-sm text-text-muted"><Shield size={16} className="text-primary mr-3" /> Credibilidade imediata</li>
                                                <li className="flex items-center text-sm text-text-muted"><Zap size={16} className="text-primary mr-3" /> Ultra Performance</li>
                                            </ul>
                                            <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                                        </div>
                                    </GlassCard>
                                </TiltCard>
                            </Link>
                        </ScrollFadeIn>

                        {/* Portfólios Profissionais (Bento: Standard 1 col) */}
                        <ScrollFadeIn delay={0.2} className="md:col-span-1">
                            <Link to="/servicos/portfolios" className="block h-full group">
                                <TiltCard>
                                    <GlassCard className="h-full flex flex-col justify-between border-transparent group-hover:border-primary/30 transition-colors">
                                        <div>
                                            <div className="w-16 h-16 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-primary/10 mb-6 group-hover:scale-110 transition-transform">
                                                <Users className="text-primary" size={28} />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Portfólios</h3>
                                            <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">Criativos & Clínicas</p>
                                            <p className="text-text-muted mb-6 leading-relaxed">
                                                Mostre o seu talento de forma irresistível. Prove seu valor antes.
                                            </p>
                                        </div>
                                        <div className="mt-auto pt-6 flex items-center justify-between border-t border-black/5">
                                            <ul className="space-y-3">
                                                <li className="flex items-center text-sm text-text-muted"><Clapperboard size={16} className="text-primary mr-3" /> Galerias ricas</li>
                                                <li className="flex items-center text-sm text-text-muted"><Share2 size={16} className="text-primary mr-3" /> Cases em destaque</li>
                                            </ul>
                                            <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                                        </div>
                                    </GlassCard>
                                </TiltCard>
                            </Link>
                        </ScrollFadeIn>

                        {/* Sistemas Customizados & CRM (Bento: Standard 1 col) */}
                        <ScrollFadeIn delay={0.3} className="md:col-span-1">
                            <Link to="/servicos/sistemas-crm" className="block h-full group">
                                <TiltCard>
                                    <GlassCard className="h-full flex flex-col justify-between border-transparent group-hover:border-primary/30 transition-colors">
                                        <div>
                                            <div className="w-16 h-16 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-primary/10 mb-6 group-hover:scale-110 transition-transform">
                                                <BarChart3 className="text-primary" size={28} />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">CRMs Customizados</h3>
                                            <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">Automação (Alto Ticket)</p>
                                            <p className="text-text-muted mb-6 leading-relaxed">
                                                Substituímos planilhas por sistemas internos seguros.
                                            </p>
                                        </div>
                                        <div className="mt-auto pt-6 flex items-center justify-between border-t border-black/5">
                                            <ul className="space-y-3">
                                                <li className="flex items-center text-sm text-text-muted"><BarChart3 size={16} className="text-primary mr-3" /> Dashboards</li>
                                                <li className="flex items-center text-sm text-text-muted"><Users size={16} className="text-primary mr-3" /> Gestão B2B</li>
                                            </ul>
                                            <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
                                        </div>
                                    </GlassCard>
                                </TiltCard>
                            </Link>
                        </ScrollFadeIn>

                        {/* Templates React (Bento: Span 2 cols) */}
                        <ScrollFadeIn delay={0.4} className="md:col-span-2">
                            <Link to="/servicos/catalogo" className="block h-full group">
                                <TiltCard>
                                    <GlassCard className="h-full flex flex-col justify-between border-transparent group-hover:border-primary/30 transition-colors">
                                        <div>
                                            <div className="w-16 h-16 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-primary/10 mb-6 group-hover:scale-110 transition-transform">
                                                <Code2 className="text-primary" size={28} />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Templates React Pro</h3>
                                            <p className="text-primary font-medium mb-4 text-sm tracking-wide uppercase">Prontos para o Ar</p>
                                            <p className="text-text-muted mb-6 leading-relaxed md:max-w-xl">
                                                Templates premium desenvolvidos em React + Vite. Personalizamos com sua marca e colocamos no ar em até 7 dias.
                                            </p>
                                        </div>
                                        <div className="mt-auto pt-6 flex flex-col sm:flex-row sm:items-center justify-between border-t border-black/5">
                                            <ul className="space-y-3 md:columns-2 w-full mb-4 sm:mb-0">
                                                <li className="flex items-center text-sm text-text-muted break-inside-avoid"><Zap size={16} className="text-primary mr-3" /> Setup ultra-rápido</li>
                                                <li className="flex items-center text-sm text-text-muted break-inside-avoid"><Layout size={16} className="text-primary mr-3" /> Código moderno e limpo</li>
                                                <li className="flex items-center text-sm text-text-muted break-inside-avoid mt-3 md:mt-0"><Code2 size={16} className="text-primary mr-3" /> React + Vite</li>
                                            </ul>
                                            <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300 ml-auto hidden sm:block" size={24} />
                                        </div>
                                    </GlassCard>
                                </TiltCard>
                            </Link>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* PROJETOS TRANSFORMADOS (PROVA SOCIAL) */}
            <section id="cases" className="py-32 bg-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop')] opacity-[0.02] bg-cover bg-center mix-blend-overlay pointer-events-none"></div>

                {/* Glows */}
                <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <ScrollFadeIn>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm shadow-sm transition-transform hover:scale-105">
                            <span className="text-xs font-bold tracking-widest text-primary uppercase">Projetos Transformados</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-16 text-white tracking-tight leading-[1.1]">
                            Resultados reais para <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">empresas reais.</span>
                        </h2>
                    </ScrollFadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-1 gap-8 lg:gap-12 max-w-4xl mx-auto">
                        {/* Case 1 */}
                        <ScrollFadeIn delay={0.1}>
                            <div className="group relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:bg-black/60 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(141,163,120,0.15)] flex flex-col md:flex-row h-full md:h-[400px]">
                                <div className="md:w-1/2 relative bg-black/40 overflow-hidden flex items-center justify-center p-6 md:p-10 border-b md:border-b-0 md:border-r border-white/5">
                                    {/* Efeito Glow no hover */}
                                    <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-primary/40 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>

                                    {/* Mockup Window */}
                                    <div className="relative w-full aspect-video bg-[#0c0c0c] rounded-lg md:rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden transform group-hover:scale-[1.03] group-hover:-translate-y-1 group-hover:rotate-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 group-hover:shadow-[0_30px_60px_rgba(141,163,120,0.2)]">
                                        {/* Browser Bar */}
                                        <div className="h-5 md:h-7 shrink-0 bg-[#1a1a1a] border-b border-white/5 flex items-center px-2 md:px-3 gap-1.5 md:gap-2">
                                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#ff5f56]"></div>
                                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#ffbd2e]"></div>
                                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#27c93f]"></div>
                                        </div>
                                        {/* Imagem Container */}
                                        <div className="flex-1 relative overflow-hidden bg-black">
                                            <img
                                                src="/atlantis-preview.png"
                                                alt="Terapia Quântica Website"
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover object-top scale-[1.01] group-hover:scale-105 transition-transform duration-[4s] ease-out"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 md:p-10 md:w-1/2 flex flex-col relative z-20 justify-center">
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        <span className="text-[10px] font-bold tracking-wider uppercase bg-primary/10 text-primary px-3 py-1.5 rounded-full border border-primary/20 backdrop-blur-md">Saúde & Bem-estar</span>
                                        <span className="text-[10px] font-bold tracking-wider uppercase bg-white/5 text-white/70 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">Engenharia Sob Medida</span>
                                        <span className="text-[10px] font-bold tracking-wider uppercase bg-accent/10 text-accent px-3 py-1.5 rounded-full border border-accent/20 backdrop-blur-md">React & Vite</span>
                                    </div>
                                    <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-primary transition-colors">Clínica de Terapia Quântica</h3>
                                    <p className="text-white/60 leading-relaxed mb-8 text-lg">
                                        Construção de uma engenharia Front-end proprietária focada em agendamentos via WhatsApp. Aumento de <strong className="text-white font-semibold">310%</strong> na taxa de conversão da Landing Page nos primeiros 30 dias.
                                    </p>
                                    <Link to="/cases/terapia-quantica" className="group/link mt-auto inline-flex items-center text-primary font-bold hover:text-white transition-colors uppercase tracking-wide text-sm">
                                        Ver case completo <ArrowRight size={18} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* FUNDADOR */}
            {/* FUNDADOR - AUTORIDADE E TRANSPARENCIA */}
            <section className="py-24 bg-white relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full blur-3xl opacity-50 z-0 pointer-events-none"></div>
                <div className="container mx-auto px-6 max-w-5xl relative z-10">
                    <ScrollFadeIn>
                        <div className="bg-bg rounded-3xl p-8 md:p-14 border border-primary/10 flex flex-col md:flex-row gap-12 items-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
                            <div className="w-32 h-32 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-xl shrink-0 relative">
                                <img src="https://github.com/vihisantos.png" alt="Vitor Santos - Especialista Tech" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-full"></div>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-text mb-2">Vitor Santos</h2>
                                <p className="text-primary font-bold mb-6 tracking-wide uppercase text-sm">CEO, Eng. Full Stack & UI/UX Designer</p>
                                <p className="text-text-muted text-lg leading-relaxed mb-6 font-medium">
                                    "A maioria das agências terceiriza o seu projeto web ou mobile para devs juniors e utiliza templates engessados. Na Capybara Holding, eu sou o fundador e o meu CNPJ está em jogo. <strong>Eu assumo a linha de frente da estratégia, do design e do seu código.</strong>"
                                </p>
                                <p className="text-text-muted leading-relaxed mb-6">
                                    Seja projetando experiências premium (UI/UX) de um SaaS complexo ou desenvolvendo um Aplicativo nativo em Flutter com alta performance, nós garantimos entrega nível <i>Silicon Valley</i> direto no Brasil.
                                </p>
                                <div className="flex items-center gap-3">
                                    <span className="flex h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
                                    <span className="text-sm font-bold text-text">Aceitando novos projetos neste mês</span>
                                </div>
                            </div>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>

            {/* CTA SECTION - WHATSAPP FOCUS - PREMIUM REDESIGN */}
            <section id="contato" className="py-24 md:py-32 relative overflow-hidden bg-bg">
                {/* Background Textures & Glows */}
                <div className="absolute inset-0 bg-linear-to-br from-primary via-accent to-dark opacity-95"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay opacity-30"></div>

                {/* Glowing Orbs */}
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
                <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen"></div>

                <div className="container mx-auto px-6 max-w-5xl relative z-10">
                    <ScrollFadeIn>
                        <div className="p-8 md:p-16 lg:p-20 rounded-[2.5rem] bg-black/20 border border-white/10 backdrop-blur-3xl shadow-[0_0_80px_rgba(0,0,0,0.6)] text-center relative overflow-hidden group">
                            {/* Inner glare line */}
                            <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent opacity-50 pointer-events-none"></div>
                            <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                            <div className="inline-flex justify-center items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white mb-8 font-semibold text-xs tracking-widest uppercase">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                Disponibilidade Imediata
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 text-white tracking-tight leading-[1.1]">
                                Pare de perder vendas por causa de <br className="hidden md:block" />
                                <span className="relative inline-block">
                                    <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-white/70">
                                        sistemas lentos e obsoletos.
                                    </span>
                                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-white/0 via-white/50 to-white/0 rounded-full blur-[2px]"></div>
                                </span>
                            </h2>

                            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
                                Me chame no WhatsApp agora. Me conte o seu problema e eu te apresento o plano exato para resolvermos isso juntos <strong className="text-white font-semibold">em semanas</strong>.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-8 relative z-20">
                                <div className="relative group/btn">
                                    <div className="absolute -inset-1 bg-linear-to-r from-primary to-accent rounded-full blur-md opacity-60 animate-pulse group-hover/btn:opacity-100 transition duration-500"></div>
                                    <GalaxyButton
                                        text="Falar no WhatsApp Imediatamente"
                                        href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20conversar%20diretamente%20com%20o%20especialista%20sobre%20o%20meu%20projeto!"
                                        className="relative h-16 px-8 md:px-12 text-sm md:text-lg w-full sm:w-auto uppercase tracking-wide font-bold"
                                    />
                                </div>
                            </div>

                            <p className="mt-10 text-white/40 text-sm font-medium flex items-center justify-center gap-2">
                                <Shield size={16} className="text-primary/50" /> Resposta garantida em até 2 horas úteis.
                            </p>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>
        </>
    )
}
