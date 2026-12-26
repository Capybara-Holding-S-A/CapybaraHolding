import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { Link } from "react-router-dom"
import { ArrowLeft, FileSignature, Scale, ShieldCheck } from "lucide-react"
import { Helmet } from "react-helmet-async"

export function GarantiasContratuais() {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-bg">
            <Helmet>
                <title>Contratos & Garantias | Capybara Holding</title>
                <meta name="description" content="Todos os projetos da Capybara Holding são formalizados via contrato com assinatura eletrônica Gov.br. Escopo blindado, transferência de propriedade intelectual e serança jurídica total." />
            </Helmet>
            <section className="relative pt-12 pb-16 overflow-hidden">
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
                            <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">Segurança B2B</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Garantias & <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
                                Contratos Jurídicos
                            </span>
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Acreditamos que relações profissionais de longo prazo começam com transparência total. Conheça nosso modelo de contratação seguro.
                        </p>
                    </ScrollFadeIn>
                </div>
            </section>

            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6 max-w-4xl">
                    <ScrollFadeIn>
                        <div className="prose prose-lg max-w-none text-text-muted">
                            <div className="mb-12">
                                <h2 className="text-3xl font-bold text-text mb-6 flex items-center gap-3">
                                    <FileSignature className="text-primary" size={32} />
                                    Assinatura com Validade Legal (.GOV.BR)
                                </h2>
                                <p>
                                    Todos os projetos desenvolvidos pela Capybara Holding são formalizados através de um contrato de prestação de serviços detalhado.
                                    Para garantir o máximo de segurança e agilidade para ambas as partes, utilizamos a <strong>Assinatura Eletrônica do Governo Federal (Gov.br)</strong>.
                                </p>
                                <p className="mt-4">
                                    Essa modalidade de assinatura possui <strong>validade legal irrefutável</strong> no Brasil, assegurando que os termos acordados
                                    (prazos, escopo, valores e propriedade intelectual) sejam respeitados integralmente, com o mesmo peso de uma assinatura reconhecida em cartório.
                                </p>
                            </div>

                            <div className="mb-12">
                                <h2 className="text-3xl font-bold text-text mb-6 flex items-center gap-3">
                                    <ShieldCheck className="text-primary" size={32} />
                                    Escopo Blindado Total (No Surprises)
                                </h2>
                                <p>
                                    Nossos contratos incluem um anexo técnico rigoroso. O que é prometido no briefing de vendas é exatamente o que consta no contrato.
                                    Isso previne o famoso "scope creep" (aumento de escopo não planejado) e garante que:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 mt-4 text-text font-medium">
                                    <li>Você saberá exatamente o que será entregue e quando será entregue.</li>
                                    <li>Não haverá cobranças extras surpresas ou "taxas ocultas" não documentadas.</li>
                                    <li>Os cronogramas de pagamentos são vinculados às entregas de etapas (milestones).</li>
                                </ul>
                            </div>

                            <div className="mb-12">
                                <h2 className="text-3xl font-bold text-text mb-6 flex items-center gap-3">
                                    <Scale className="text-primary" size={32} />
                                    Propriedade Intelectual (Seu código é seu)
                                </h2>
                                <p>
                                    Conforme nossa política padrão, salvo acordos de licenciamento contínuo (SaaS corporativo),
                                    <strong> a propriedade intelectual do código fonte e dos designs criados sob encomenda (Tailor-made) é transferida para a sua empresa</strong> após o pagamento integral e homologação do projeto.
                                </p>
                                <p className="mt-4">
                                    Isso significa que você não ficará "refém" da nossa agência. Você recebe os repositórios, os assets originais (Figma)
                                    e total liberdade para continuar seu projeto internamente se desejar no futuro.
                                </p>
                            </div>
                        </div>
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
