import { useState, useRef, useEffect } from "react"
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { GalaxyButton } from "@/components/ui/premium/GalaxyButton"
import { Link } from "react-router-dom"
import { ArrowLeft, CheckCircle, Globe } from "lucide-react"
import { Helmet } from "react-helmet-async"

export function Institucional() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [iframeScale, setIframeScale] = useState(1);
    const [iframeRequested, setIframeRequested] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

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
                <title>Sites Institucionais | Capybara Holding</title>
                <meta name="description" content="Criamos sites institucionais de alta performaância para emprésas B2B em São Paulo e Brasil. Design tailor-made, SEO otimizado, Core Web Vitals aprovados. Solicite um orçamento." />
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
                            <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">Maior Credibilidade</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            O Símbolo Maior da sua <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                                Autoridade de Mercado
                            </span>
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Empresas sem um site institucional robusto deixam dinheiro na mesa todos os dias. Construímos plataformas focadas em SEO, alta velocidade e conversão via WhatsApp.
                        </p>
                        <GalaxyButton
                            text="Falar com Especialista"
                            href="https://wa.me/5511937507066?text=Olá,%20tenho%20interesse%20em%20um%20Site%20Institucional."
                            className="mx-auto"
                        />
                    </ScrollFadeIn>
                </div>
            </section>

            {/* Dores & Problemas */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <ScrollFadeIn>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text">
                                Um site lento e genérico <br className="hidden md:block" />
                                <span className="text-primary">destrói suas vendas.</span>
                            </h2>
                            <p className="text-lg text-text-muted mb-8 leading-relaxed">
                                No mercado B2B, o primeiro lugar onde seu prospect vai validar sua empresa é no Google e no seu website próprio.
                                Se o seu site demora mais de 3 segundos para carregar, ou se parece um template amador de 2010, o seu cliente clica no botão de "Voltar" e <strong>cai direto no site do seu concorrente.</strong>
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Perda de credibilidade na primeira impressão.",
                                    "Google pune sites lentos (você some das buscas).",
                                    "Falta de um botão direto para WhatsApp ou formulário claro."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-text">
                                        <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </ScrollFadeIn>
                        <ScrollFadeIn delay={0.2} className="relative">
                            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
                            <div className="bg-bg border border-black/5 p-10 rounded-3xl shadow-xl">
                                <h3 className="text-2xl font-bold mb-4">A Nossa Solução</h3>
                                <p className="text-text-muted mb-6">Em vez de um site "panfleto", nós construímos uma <strong>Máquina de Atração</strong> otimizada, validada e extremamente rápida.</p>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <span className="text-primary font-bold">1</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Design Tailor-Made</h4>
                                            <p className="text-sm text-text-muted">Projetado do zero para a sua marca, visando o perfil exato do seu cliente ideal.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <span className="text-primary font-bold">2</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold">Alta Performance (CWV)</h4>
                                            <p className="text-sm text-text-muted">Projetados para cumprir os rigorosos requisitos do Google Core Web Vitals.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* SHOWCASE TEMPLATE PREMIUM */}
            <section className="py-32 relative overflow-hidden bg-bg border-y border-black/5">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-bl from-primary/5 to-transparent z-0 pointer-events-none"></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Text Content */}
                        <ScrollFadeIn>
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-text tracking-tight">
                                A Primeira Impressão <br /> <span className="text-primary">Tem que ser Premium.</span>
                            </h2>
                            <p className="text-lg text-text-muted mb-8 leading-relaxed max-w-xl">
                                Não utilizamos sistemas arcaicos de arrastar e soltar. Construímos a vitrine da sua empresa sob código nativo (<strong className="text-text">React & Tailwind</strong>), entregando um layout projetado para fechar contratos de alto ticket.
                            </p>

                            <div className="flex flex-col gap-5 mb-10">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-1 bg-green-100 rounded-full text-green-600"><CheckCircle size={16} /></div>
                                    <div>
                                        <h4 className="font-bold text-text">Arquitetura Multilíngue (i18n)</h4>
                                        <p className="text-sm text-text-muted">Preparado para empresas que miram o exterior, troca de idioma sem carregamento de página.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-1 bg-green-100 rounded-full text-green-600"><CheckCircle size={16} /></div>
                                    <div>
                                        <h4 className="font-bold text-text">Micro-interações (Framer Motion)</h4>
                                        <p className="text-sm text-text-muted">Componentes que reagem ao toque e ao scroll, gerando percepção de inovação e valor altíssimo.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-1 bg-green-100 rounded-full text-green-600"><CheckCircle size={16} /></div>
                                    <div>
                                        <h4 className="font-bold text-text">Responsividade Total</h4>
                                        <p className="text-sm text-text-muted">A tela se molda perfeitamente em telas 4K, iPads e smartphones antigos de forma fluida.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <GalaxyButton
                                    text="Ver Template em Ação"
                                    href="https://vihisantos.github.io/site_institucional/"
                                />
                            </div>
                        </ScrollFadeIn>

                        {/* Interactive UI Mockup */}
                        <ScrollFadeIn delay={0.2} className="relative z-10 lg:h-[600px] flex items-center justify-center perspective-[1000px]">
                            {/* Glow Behind Mac */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

                            {/* MacOS Browser Container */}
                            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.12)] border border-[#E5E7EB] overflow-hidden transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 hover:scale-105 transition-all duration-700 ease-out border-t-0 ring-1 ring-black/5">
                                {/* Browser Toolbar */}
                                <div className="h-10 bg-[#F3F4F6] border-b border-[#E5E7EB] flex items-center px-4 relative">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
                                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
                                        <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
                                    </div>
                                    <a
                                        href="https://vihisantos.github.io/site_institucional/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white px-3 py-1 pb-1.5 rounded-md border border-[#E5E7EB] shadow-xs text-xs text-gray-500 font-medium w-64 justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                                    >
                                        <Globe size={12} className="text-gray-400" />
                                        <span>vihisantos.github.io/site_institucional</span>
                                    </a>
                                </div>

                                {/* Inner App UI Simulate (Now Real Iframe with Scale Hack) */}
                                <div ref={containerRef} className="relative aspect-16/10 bg-[#FAFAFA] flex flex-col overflow-hidden">
                                    <div className="w-full h-full relative overflow-hidden">
                                        {iframeRequested ? (
                                            <iframe
                                                src="https://vihisantos.github.io/site_institucional/"
                                                className="absolute top-0 left-0 border-none pointer-events-auto bg-white origin-top-left"
                                                style={{
                                                    width: '1440px',
                                                    height: '900px',
                                                    transform: `scale(${iframeScale})`,
                                                }}
                                                title="Site Institucional"
                                                loading="lazy"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-linear-to-br from-[#F8FAFC] to-[#E8EEF2] p-6 text-center">
                                                <Globe size={36} className="text-primary" />
                                                <p className="max-w-sm text-sm text-text-muted">A demonstração interativa carrega somente quando você solicitar.</p>
                                                <button type="button" onClick={() => setIframeRequested(true)} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                                                    Carregar demonstração
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </ScrollFadeIn>
                    </div>
                </div>
            </section>

            {/* Metodologia de Trabalho */}
            <section className="py-24 bg-bg border-y border-black/5">
                <div className="container mx-auto px-6 max-w-5xl text-center">
                    <ScrollFadeIn>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-24 text-text">A Linha de Evolução <br className="md:hidden" />do Seu Projeto</h2>
                    </ScrollFadeIn>

                    <div className="relative">
                        {/* Trilha/Linha Vertical */}
                        <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-1 bg-primary/10 rounded-full md:-translate-x-1/2 z-0"></div>

                        <div className="space-y-12 md:space-y-24 relative z-10 w-full mb-8">
                            {[
                                { step: "01", title: "Imersão & Briefing", desc: "Mergulhamos no ecossistema da sua empresa. Entendemos seu público-alvo, objetivo de conversão e principais referências para construirmos a base técnica e visual." },
                                { step: "02", title: "Design UX/UI Exclusivo", desc: "Prototipamos as telas em alta fidelidade. O foco é desenhar a jornada do cliente guiada para fechamentos (UX) e garantir sua aprovação estética antes de codar." },
                                { step: "03", title: "Codificação Nativa", desc: "Damos vida à interface usando React. Longe dos templates genéricos, blindamos seu código para atingir performance absurda (carregamentos abaixo de 1s)." },
                                { step: "04", title: "Deploy e Motores de Busca", desc: "Publicamos seu projeto em plataformas de excelência, como Vercel ou Netlify. Aplicamos as diretrizes do Google (SEO Técnico, Sitemaps e Semântica) para máxima indexação." },
                                { step: "05", title: "Plano de Manutenção Constante", desc: "Oferecemos assessoria continuada sob demanda: atualizações de conteúdo, evoluções na interface gráfica e suporte contínuo para evitar vulnerabilidades." }
                            ].map((item, i) => {
                                const isLeft = i % 2 === 0;

                                return (
                                    <ScrollFadeIn key={i} delay={0.1}>
                                        <div className="flex flex-col md:flex-row md:items-center relative min-h-[120px] mb-8 md:mb-0">

                                            {/* Card Esquerda (Aparece Apenas no Desktop) */}
                                            <div className={`hidden md:block w-[calc(50%-2rem)] pr-12 text-right ${isLeft ? '' : 'invisible'}`}>
                                                <div className="bg-white p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-black/5 hover:-translate-y-1 transition-transform hover:border-primary/20 hover:shadow-primary/5">
                                                    <h3 className="text-2xl font-bold mb-3 text-text">{item.title}</h3>
                                                    <p className="text-text-muted leading-relaxed">{item.desc}</p>
                                                </div>
                                            </div>

                                            {/* Número Central/Lateral */}
                                            <div className="absolute left-0 top-0 md:left-1/2 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-16 h-16 shrink-0 rounded-2xl bg-white border border-primary/20 shadow-xl shadow-primary/10 flex items-center justify-center text-primary font-black text-xl z-20">
                                                <div className="absolute inset-0 bg-primary/5 rounded-2xl"></div>
                                                <span className="relative z-10">{item.step}</span>
                                            </div>

                                            {/* Card Direita (Ou Mobile Único) */}
                                            <div className={`w-full md:w-[calc(50%-2rem)] md:ml-auto pl-24 md:pl-12 text-left ${!isLeft ? '' : 'md:invisible block'}`}>
                                                <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-black/5 hover:-translate-y-1 transition-transform hover:border-primary/20 hover:shadow-primary/5">
                                                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-text">{item.title}</h3>
                                                    <p className="text-text-muted leading-relaxed text-sm md:text-base">{item.desc}</p>
                                                </div>
                                            </div>

                                        </div>
                                    </ScrollFadeIn>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <ScrollFadeIn>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para elevar o nível da sua empresa?</h2>
                        <p className="text-lg text-text-muted mb-10">Pare de perder clientes para empresas com sites melhores construídos. Nós resolvemos isso para você.</p>
                        <GalaxyButton
                            text="Falar com Especialista Agora"
                            href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20Site%20Institucional."
                            className="mx-auto"
                        />
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
