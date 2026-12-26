import { useState, useRef, useEffect } from "react"
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { GalaxyButton } from "@/components/ui/premium/GalaxyButton"
import { Link } from "react-router-dom"
import { ArrowLeft, Monitor, Camera, Stethoscope, Globe } from "lucide-react"
import { Helmet } from "react-helmet-async"

const PORTFOLIO_MODELS = [
    {
        id: "fotografo",
        name: "FrameStudio",
        icon: <Camera size={16} />,
        url: "vihisantos.github.io/portfolio-fotografo",
        realLink: "https://vihisantos.github.io/portfolio-fotografo/",
        theme: "Editorial Premium",
        description: "Galeria em Masonry Layout de altíssima performance. Desenvolvido para fotógrafos e videomakers audaciosos.",
        type: "iframe"
    },
    {
        id: "imersive",
        name: "Imersive 3D",
        icon: <Monitor size={16} />,
        url: "vihi.cc/imersiveblock",
        realLink: "https://vihisantos.github.io/imersiveblock/",
        theme: "Tech & 3D (Three.js)",
        description: "Uma experiência interativa em 3D WebGL. Feito para estúdios criativos e agências que precisam impressionar no primeiro segundo.",
        type: "iframe"
    },
    {
        id: "psicologo",
        name: "Clínica & Saúde",
        icon: <Stethoscope size={16} />,
        url: "vihi.cc/portfolio-profissional",
        realLink: "https://vihisantos.github.io/portfolio-profissional/",
        theme: "Clean & Sereno",
        description: "Foco total em confiança e conversão (agendamentos). Design minimalista, tons pastéis e prova social integrada.",
        type: "iframe"
    }
];

export function Portfolios() {
    const [activeModelId, setActiveModelId] = useState("fotografo");
    const activeModel = PORTFOLIO_MODELS.find(m => m.id === activeModelId) || PORTFOLIO_MODELS[0];

    const containerRef = useRef<HTMLDivElement>(null);
    const [iframeScale, setIframeScale] = useState(1);
    const [iframeRequested, setIframeRequested] = useState(false);

    useEffect(() => {
        if (!containerRef.current) return;
        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const width = entry.contentRect.width;
                setIframeScale(width / 1440);
            }
        });
        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="min-h-screen">
            <Helmet>
                <title>Portfólios Profissionais | Capybara Holding</title>
                <meta name="description" content="Tenha um portfólio de alta conversão para destacar seus projetos e capturar orçamentos de alto valor." />
            </Helmet>
            <section className="relative pt-36 pb-24 overflow-hidden">
                <div className="absolute inset-0 bg-dark z-[-2]"></div>
                <div className="absolute inset-0 z-[-1] opacity-50"><GlowingBackground /></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <ScrollFadeIn>
                        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors font-medium">
                            <ArrowLeft size={16} />
                            Voltar para a Home
                        </Link>
                        <br />
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
                            <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">Especial para Criativos & Clínicas</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Seu Trabalho Merece <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                                o Palco Principal
                            </span>
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Crie apresentações magnéticas. Deixe seus casos de sucesso, fotografias, vídeos ou currículo vitrine mostrarem o seu valor antes mesmo da primeira reunião. O seu portfólio é o seu crachá VIP.
                        </p>
                        <GalaxyButton
                            text="Solicitar Orçamento de Portfólio"
                            href="https://wa.me/5511937507066?text=Olá,%20tenho%20interesse%20em%20um%20Portfólio%20Profissional."
                            className="mx-auto"
                        />
                    </ScrollFadeIn>
                </div>
            </section>
            {/* Para Quem É */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <ScrollFadeIn>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text">
                            A vitrine definitiva para a <br className="hidden md:block" />
                            <span className="text-primary">sua excelência.</span>
                        </h2>
                        <p className="text-lg text-text-muted max-w-2xl mx-auto mb-16 leading-relaxed">
                            Profissionais de alto padrão não podem ter sites medianos. O seu trabalho precisa brilhar na tela do seu futuro cliente, sem engasgos e com resolução perfeita.
                        </p>
                    </ScrollFadeIn>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { title: "Arquitetos", desc: "Projetos em tela cheia." },
                            { title: "Médicos", desc: "Casos Clínicos & Artigos." },
                            { title: "Agências", desc: "Cases de Sucesso B2B." },
                            { title: "Designers", desc: "Dribbble-like Galleries." }
                        ].map((item, i) => (
                            <ScrollFadeIn key={i} delay={i * 0.1}>
                                <div className="p-6 bg-bg border border-black/5 rounded-2xl flex flex-col items-center justify-center hover:border-primary/30 transition-colors h-full">
                                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                                    <span className="text-sm text-text-muted">{item.desc}</span>
                                </div>
                            </ScrollFadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Showcase Interativo Multimodelo */}
            <section className="py-24 md:py-32 bg-bg relative overflow-hidden border-t border-black/5">
                <div className="container mx-auto px-6 max-w-6xl text-center">
                    <ScrollFadeIn>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-text tracking-tight">
                            Explore nossos <span className="text-primary italic">Modelos Premium</span>
                        </h2>
                        <p className="text-lg text-text-muted max-w-2xl mx-auto mb-16 leading-relaxed">
                            Selecione o nicho mais próximo do seu negócio, veja como estruturamos a experiência real e imagine seu nome brilhando no topo.
                        </p>
                    </ScrollFadeIn>

                    {/* Tabs / Pills */}
                    <ScrollFadeIn delay={0.1}>
                        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16">
                            {PORTFOLIO_MODELS.map((model) => (
                                <button
                                    key={model.id}
                                    onClick={() => { setActiveModelId(model.id); setIframeRequested(false); }}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeModelId === model.id
                                        ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                                        : "bg-white text-text-muted border border-black/5 hover:border-primary/30 hover:text-primary hover:-translate-y-1 shadow-sm"
                                        }`}
                                >
                                    {model.icon}
                                    {model.name}
                                </button>
                            ))}
                        </div>
                    </ScrollFadeIn>

                    {/* Mockup MacOS Dinâmico */}
                    <ScrollFadeIn delay={0.2}>
                        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center text-left">

                            {/* Esquerda: Info Dinâmica */}
                            <div className="w-full lg:w-1/3 flex flex-col gap-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary w-fit text-sm font-semibold tracking-wide uppercase">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                    Foco: {activeModel.theme}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-extrabold text-text leading-tight">{activeModel.name}</h3>
                                <p className="text-text-muted text-lg leading-relaxed">
                                    {activeModel.description}
                                </p>
                                <div className="mt-4">
                                    <GalaxyButton
                                        text={`Quero o modelo ${activeModel.name}`}
                                        href={`https://wa.me/5511937507066?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20modelo%20de%20Portf%C3%B3lio%20${encodeURIComponent(activeModel.name)}`}
                                    />
                                </div>
                            </div>

                            {/* Direita: Janela MacOS com iFrame */}
                            <div className="w-full lg:w-2/3 @container">
                                <div className="w-full bg-white rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.12)] border border-[#E5E7EB] overflow-hidden transform hover:-translate-y-2 hover:shadow-[0_40px_120px_rgba(0,0,0,0.15)] transition-all duration-500 ring-1 ring-black/5">
                                    {/* Browser Toolbar */}
                                    <div className="h-10 bg-[#F3F4F6] border-b border-[#E5E7EB] flex items-center px-4 relative">
                                        {/* Mac Dots */}
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
                                            <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
                                            <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
                                        </div>

                                        {/* URL Bar */}
                                        <a
                                            href={activeModel.realLink !== "#" ? activeModel.realLink : "#"}
                                            target={activeModel.realLink !== "#" ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white px-4 py-1 pb-1.5 rounded-md border border-[#E5E7EB] shadow-sm text-xs text-gray-500 font-medium w-3/4 max-w-sm justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                                        >
                                            <Globe size={12} className="text-primary/60" />
                                            <span className="truncate">{activeModel.url}</span>
                                        </a>
                                    </div>

                                    {/* Content Screen */}
                                    <div ref={containerRef} className="w-full bg-[#FAFAFA] relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
                                        {activeModel.type === "iframe" ? (
                                            <div className="w-full h-full relative overflow-hidden">
                                                {iframeRequested ? (
                                                    <iframe
                                                        key={activeModel.id}
                                                        src={activeModel.realLink}
                                                        className="absolute top-0 left-0 border-none pointer-events-auto bg-white origin-top-left"
                                                        style={{
                                                            width: '1440px',
                                                            height: '900px',
                                                            transform: `scale(${iframeScale})`,
                                                        }}
                                                        title={activeModel.name}
                                                        loading="lazy"
                                                        referrerPolicy="strict-origin-when-cross-origin"
                                                    />
                                                ) : (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-linear-to-br from-[#F8FAFC] to-[#E8EEF2] p-6 text-center">
                                                        <Monitor size={36} className="text-primary" />
                                                        <p className="max-w-sm text-sm text-text-muted">A demonstração carrega somente quando você solicitar.</p>
                                                        <button type="button" onClick={() => setIframeRequested(true)} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                                                            Carregar demonstração
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="w-full h-full flex flex-col pt-8 px-8 gap-6 bg-linear-to-br from-[#F8FAFC] to-[#F1F5F9] animate-pulse">
                                                {/* Simulated Content for Clinical Portfolio */}
                                                <div className="flex justify-between items-center w-full">
                                                    <div className="w-32 h-6 bg-gray-200 rounded-full"></div>
                                                    <div className="flex gap-4">
                                                        <div className="w-16 h-2 bg-gray-200 rounded-full"></div>
                                                        <div className="w-16 h-2 bg-gray-200 rounded-full"></div>
                                                        <div className="w-16 h-2 bg-gray-200 rounded-full hidden sm:block"></div>
                                                    </div>
                                                </div>
                                                <div className="flex gap-8 mt-10 h-full">
                                                    <div className="w-full sm:w-1/2 flex flex-col gap-4">
                                                        <div className="w-24 h-4 bg-primary/20 rounded-full"></div>
                                                        <div className="w-full h-12 sm:h-16 bg-gray-300 rounded-xl"></div>
                                                        <div className="w-3/4 h-12 sm:h-16 bg-gray-300 rounded-xl"></div>
                                                        <div className="w-full h-4 bg-gray-200 rounded-full mt-4"></div>
                                                        <div className="w-5/6 h-4 bg-gray-200 rounded-full"></div>
                                                        <div className="w-40 h-10 bg-primary/80 rounded-lg mt-6"></div>
                                                    </div>
                                                    <div className="hidden sm:block w-1/2 bg-gray-200 rounded-t-3xl border border-gray-300 shadow-inner relative overflow-hidden">
                                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-gray-300/50 to-transparent"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </ScrollFadeIn>
                </div>
            </section>

            {/* Features Especiais */}            <section className="py-24 bg-bg border-y border-black/5">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <ScrollFadeIn className="md:w-1/2">
                            <div className="bg-white border border-black/5 p-10 rounded-3xl grid grid-cols-1 sm:grid-cols-2 gap-8 shadow-sm">
                                {[
                                    { title: "Carregamento Lazy-Load", desc: "Dezenas de fotos pesadas carregam instantaneamente." },
                                    { title: "Gestão Integrada", desc: "Adicione trabalhos pelo celular sem ajuda técnica (sob consulta)." },
                                    { title: "SEO de Imagens", desc: "Nova semântica que potencializa chances de rankear no Google Imagens." },
                                    { title: "Modo Escuro Native", desc: "Fundo preto valoriza cores e fotografias à noite." }
                                ].map((feature, i) => (
                                    <div key={i} className="flex flex-col gap-2">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-primary"></div>
                                        </div>
                                        <h4 className="font-bold">{feature.title}</h4>
                                        <p className="text-sm text-text-muted">{feature.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </ScrollFadeIn>
                        <ScrollFadeIn delay={0.2} className="md:w-1/2">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Desenhado para <br />
                                <span className="text-primary">fazer você ser escolhido.</span>
                            </h2>
                            <p className="text-lg text-text-muted leading-relaxed">
                                Nós otimizamos cada pixel para garantir que a obra seja a protagonista. Seus potenciais clientes navegam de forma fluída pelo seu histórico e clicam no botão do WhatsApp já convencidos da sua qualidade.
                            </p>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <ScrollFadeIn>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Construa seu Crachá VIP Online.</h2>
                        <p className="text-lg text-text-muted mb-10">Converse com nossos arquitetos de software para desenhar o portfólio definitivo.</p>
                        <GalaxyButton
                            text="Solicitar Orçamento via WhatsApp"
                            href="https://wa.me/5511937507066?text=Olá,%20tenho%20interesse%20em%20um%20Portfólio%20Exclusivo."
                            className="mx-auto"
                        />
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
