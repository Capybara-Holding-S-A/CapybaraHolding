import { Globe, Code2, Layout, Smartphone, CheckCircle2 } from "lucide-react";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { GalaxyButton } from "@/components/ui/premium/GalaxyButton";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { StatCounter } from "@/components/ui/StatCounter";
import { LighthouseBadge } from "@/components/ui/LighthouseBadge";
import { QuanticOrb } from "@/components/ui/QuanticOrb";
import { useRef } from "react";

export function TerapiaQuanticaCase() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const yParallax = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
    const opacityHero = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    return (
        <div ref={containerRef} className="bg-dark min-h-screen text-text font-sans selection:bg-primary/30 selection:text-white pt-24 overflow-x-hidden">
            <Helmet>
                <title>Case: Landing Page Terapia Quântica | Capybara Holding</title>
                <meta name="description" content="Landing Page para clínica de terapias, focada em conversão via WhatsApp." />
            </Helmet>

            {/* Reading Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary z-100 origin-left"
                style={{ scaleX }}
            />

            {/* HEADER HERO */}
            <section className="relative pt-20 pb-32 overflow-hidden bg-black/40 border-b border-white/5">
                <QuanticOrb delay={0} size="w-[500px] h-[500px]" className="-top-20 -right-20" />
                <QuanticOrb delay={2} size="w-[400px] h-[400px]" className="top-1/2 -left-20" color="bg-accent/10" />

                <motion.div
                    style={{ y: yParallax, opacity: opacityHero }}
                    className="container mx-auto px-6 max-w-5xl relative z-10 text-center"
                >
                    <div className="flex flex-wrap justify-center items-center gap-3 mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                            <span className="text-xs font-bold tracking-widest text-primary uppercase">Saúde & Bem-estar</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                            <span className="text-xs font-bold tracking-widest text-white/70 uppercase">Engenharia Sob Medida</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm">
                            <span className="text-xs font-bold tracking-widest text-accent uppercase">React & Vite</span>
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8 text-white tracking-tight leading-tight">
                        Construção Digital da <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Terapia Quântica</span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12">
                        Como estruturamos uma engenharia Full-Stack proprietária, focada em conversão para uma clínica de alto padrão, garantindo performance técnica impecável e estética "Silicon Valley".
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent pointer-events-none"></div>
                        <div className="text-center relative z-10">
                            <StatCounter value={310} suffix="%" className="text-primary text-4xl font-bold mb-2 block" />
                            <p className="text-white/60 text-sm uppercase tracking-wider font-semibold">Txa. de Conversão</p>
                        </div>
                        <div className="text-center relative z-10">
                            <StatCounter value={1} prefix="< " suffix="s" className="text-white text-4xl font-bold mb-2 block" />
                            <p className="text-white/60 text-sm uppercase tracking-wider font-semibold">Tempo de Load</p>
                        </div>
                        <div className="text-center relative z-10">
                            <StatCounter value={99} suffix="/100" className="text-white text-4xl font-bold mb-2 block" />
                            <p className="text-white/60 text-sm uppercase tracking-wider font-semibold">Lighthouse SEO</p>
                        </div>
                        <div className="text-center relative z-10">
                            <StatCounter value={100} suffix="%" className="text-white text-4xl font-bold mb-2 block" />
                            <p className="text-white/60 text-sm uppercase tracking-wider font-semibold">Mobile Ready</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* THUMBNAIL DO PROJETO */}
            <section className="py-0 relative z-20 -mt-16 container mx-auto px-6 max-w-6xl">
                <ScrollFadeIn>
                    <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] relative group">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                        <img
                            src="/atlantis-preview.png"
                            alt="Preview do Projeto Terapia Quântica"
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </ScrollFadeIn>
            </section>

            {/* O DESAFIO & A SOLUÇÃO */}
            <section className="py-24 container mx-auto px-6 max-w-4xl">
                <div className="grid md:grid-cols-2 gap-16 mb-24">
                    <ScrollFadeIn>
                        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 border border-red-500/30">1</span>
                            O Desafio
                        </h2>
                        <div className="prose prose-invert prose-lg text-white/70">
                            <p>
                                O mercado de Terapias Holísticas e Quânticas sofre com a falta de identidade digital autêntica. O desafio não era apenas "fazer um site", mas traduzir uma prática terapêutica complexa e de alta vibração em uma interface que passasse confiança e acolhimento.
                            </p>
                            <p>
                                Partimos de uma tela em branco. Não havia presença digital sólida ou funil de vendas preparado para a escala. Precisávamos criar uma infraestrutura que suportasse anúncios e convertesse visitantes curiosos em pacientes reais desde o primeiro dia.
                            </p>
                        </div>
                    </ScrollFadeIn>

                    <ScrollFadeIn delay={0.2}>
                        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">2</span>
                            A Solução
                        </h2>
                        <div className="prose prose-invert prose-lg text-white/70">
                            <p>
                                Construímos uma arquitetura proprietária **do zero**, fundamentada em um briefing imersivo e visitas presenciais. Viajamos para mergulhar no dia a dia da clínica, entendendo cada nuance do processo de trabalho da cliente para espelhar isso no código.
                            </p>
                            <p>
                                Implementamos CTAs diretos via WhatsApp com algoritmos de pré-preenchimento, eliminando o atrito de formulários e conectando a terapeuta ao paciente de forma humana e instantânea, preservando a essência do atendimento.
                            </p>
                        </div>
                    </ScrollFadeIn>
                </div>

                {/* TECH STACK & LIGHTHOUSE SECTION */}
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2">
                        <ScrollFadeIn>
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-md relative overflow-hidden">
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 blur-3xl"></div>
                                <h3 className="text-2xl font-bold text-white mb-8">Stack Tecnológico</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                                    <div className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-[#bbdefb] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                            <Code2 className="text-[#03a9f4]" size={28} />
                                        </div>
                                        <span className="text-white/60 group-hover:text-primary-100 font-medium text-xs transition-colors">React JS</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center shadow-lg border border-white/20 group-hover:scale-110 transition-transform">
                                            <span className="text-white font-bold text-xl">V</span>
                                        </div>
                                        <span className="text-white/60 group-hover:text-primary-100 font-medium text-xs transition-colors">Vite</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-[#0ea5e9]/20 flex items-center justify-center shadow-lg border border-[#0ea5e9]/30 group-hover:scale-110 transition-transform">
                                            <Layout className="text-[#0ea5e9]" size={28} />
                                        </div>
                                        <span className="text-white/60 group-hover:text-primary-100 font-medium text-xs transition-colors">Tailwind CSS</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-[#f0ebff] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                            <Smartphone className="text-[#8b5cf6]" size={28} />
                                        </div>
                                        <span className="text-white/60 group-hover:text-primary-100 font-medium text-xs transition-colors">Mobile First</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-[#1e293b] flex items-center justify-center shadow-lg border border-white/10 group-hover:scale-110 transition-transform">
                                            <Globe className="text-white" size={28} />
                                        </div>
                                        <span className="text-white/60 group-hover:text-primary-100 font-medium text-xs transition-colors">Vercel (Infra)</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollFadeIn>
                    </div>

                    <ScrollFadeIn delay={0.3}>
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <LighthouseBadge />
                            <div className="text-center">
                                <p className="text-white font-bold flex items-center gap-2 justify-center">
                                    <CheckCircle2 size={16} className="text-primary" />
                                    Google Verified
                                </p>
                                <p className="text-white/40 text-xs">Performance técnica nível A+</p>
                            </div>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>

            {/* CALL TO ACTION BOT */}
            <section className="py-24 border-t border-white/10 bg-black/40 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(163,184,153,0.1),transparent_70%)] pointer-events-none"></div>
                <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
                    <ScrollFadeIn>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                            Sua empresa precisa de uma<br className="hidden md:block" /> transformação assim?
                        </h2>
                        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                            Chega de perder vendas por sites que travam ou têm um visual amador. Protegemos os dados dos seus clientes entregando engenharia de fato.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <GalaxyButton
                                text="Solicitar Orçamento"
                                href="https://wa.me/5511937507066"
                                className="w-full sm:w-auto"
                            />
                            <Link
                                to="/"
                                className="text-white/60 hover:text-white font-medium transition-colors border-b border-transparent hover:border-white/40 pb-1"
                            >
                                Voltar para a Página Inicial
                            </Link>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    );
}
