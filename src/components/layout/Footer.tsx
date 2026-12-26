import { ArrowUp, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const BlinkingGrid = () => {
    // Definindo posições e delays para os "quadradinhos que piscam"
    const squares = [
        { top: "15%", left: "10%", delay: 0 },
        { top: "60%", left: "25%", delay: 2 },
        { top: "35%", left: "70%", delay: 1 },
        { top: "80%", left: "55%", delay: 3 },
        { top: "10%", left: "85%", delay: 1.5 },
        { top: "75%", left: "15%", delay: 0.5 },
        { top: "30%", left: "45%", delay: 2.5 },
        { top: "50%", left: "90%", delay: 1.2 },
        { top: "85%", left: "80%", delay: 3.5 },
        { top: "45%", left: "20%", delay: 0.8 },
        { top: "20%", left: "60%", delay: 2.2 },
        { top: "70%", left: "65%", delay: 1.7 },
        { top: "25%", left: "80%", delay: 0.3 },
        { top: "90%", left: "35%", delay: 2.8 },
        { top: "5%", left: "50%", delay: 1.1 },
    ];

    return (
        <div className="absolute inset-0 pointer-events-none z-0 opacity-100">
            {/* Grid base */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)]"></div>

            {/* Squares Animated */}
            {squares.map((sq, i) => (
                <motion.div
                    key={i}
                    className="absolute w-16 h-16 bg-white/20"
                    style={{ top: sq.top, left: sq.left }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: sq.delay,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Fade-out Inferior */}
            <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-[#09090b] via-transparent to-transparent pointer-events-none"></div>
        </div>
    );
}

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-[#09090b] text-white pt-24 pb-12 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <BlinkingGrid />
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">

                    <div className="md:col-span-6 flex flex-col items-start">
                        <Link to="/" className="flex flex-row items-center gap-6 mb-8 group shrink-0">
                            <motion.img
                                whileHover={{ rotate: 5, scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                src="/logoone.png"
                                alt="Capybara Holding Logo"
                                className="w-auto h-36 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] filter brightness-110"
                            />
                            <div className="flex flex-col justify-center">
                                <span className="font-black tracking-[0.25em] text-3xl leading-none transition-colors duration-500 text-white drop-shadow-md group-hover:text-white/90">
                                    CAPYBARA
                                </span>
                                <span className="font-medium tracking-[0.3em] text-[15px] leading-none transition-colors duration-500 mt-2 text-white/50 drop-shadow-sm group-hover:text-white/80">
                                    HOLDING
                                </span>
                            </div>
                        </Link>
                        <p className="text-white/60 max-w-md text-lg font-light leading-relaxed mt-4">
                            Soluções digitais premium criadas para impulsionar desde pequenas empresas até grandes corporações.
                            Elevamos o padrão tecnológico e estético do seu negócio.
                        </p>
                    </div>

                    <div className="md:col-span-3 pt-4">
                        <h4 className="font-bold text-xl mb-8 text-white tracking-wide flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-white/20 inline-block"></span> Soluções
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Sites Institucionais", path: "/servicos/sites-institucionais" },
                                { name: "Portfólios Profissionais", path: "/servicos/portfolios" },
                                { name: "Sistemas & CRMs", path: "/servicos/sistemas-crm" },
                                { name: "Catálogo de Templates", path: "/servicos/catalogo" },

                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="group flex items-center text-white/50 hover:text-white transition-colors cursor-pointer w-fit">
                                        <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-300 mr-2 text-white/80" />
                                        <span className="group-hover:translate-x-2 transition-transform duration-300 block">{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3 pt-4">
                        <h4 className="font-bold text-xl mb-8 text-white tracking-wide flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-white/20 inline-block"></span> Legal & Contato
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Contratos & Garantias", path: "/contratos-e-garantias" },
                                { name: "Política de Privacidade", path: "/politica-de-privacidade" },
                                { name: "Solicitar Orçamento", path: "/contato" },
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="group flex items-center text-white/50 hover:text-white transition-colors cursor-pointer w-fit">
                                        <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-300 mr-2 text-white/80" />
                                        <span className="group-hover:translate-x-2 transition-transform duration-300 block">{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-6">
                                <a href="mailto:contato@capybaraholding.com.br" className="text-white/40 hover:text-white transition-colors text-sm underline decoration-white/20 underline-offset-4 w-fit inline-block">
                                    contato@capybaraholding.com.br
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-10 flex flex-col items-center justify-center gap-4 relative">
                    <button
                        onClick={scrollToTop}
                        className="absolute right-0 top-10 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 border border-white/10 hover:scale-110 hover:border-white/30"
                        aria-label="Voltar ao topo"
                    >
                        <ArrowUp size={20} className="text-white/60" />
                    </button>

                    <p className="text-white/40 text-sm font-light text-center">
                        &copy; {currentYear} Capybara Holding. Todos os direitos reservados.
                    </p>

                    <a
                        href="https://vihisantos.github.io/My.Portfolio/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/20 text-xs font-light tracking-widest text-center cursor-default hover:text-white/20 decoration-transparent"
                    >
                        CRIADO POR CAPYBARA HOLDING
                    </a>
                </div>
            </div>
        </footer>
    )
}
