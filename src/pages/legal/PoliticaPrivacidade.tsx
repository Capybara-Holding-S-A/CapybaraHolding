import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn"
import { GlowingBackground } from "@/components/ui/premium/GlowingBackground"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Helmet } from "react-helmet-async"

export function PoliticaPrivacidade() {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-bg">
            <Helmet>
                <title>Política de Privacidade | Capybara Holding</title>
                <meta name="description" content="Saiba como a Capybara Holding coleta, trata e protege seus dados pessoais de acordo com a LGPD. Sua privacidade é nossa prioridade." />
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
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Política de Privacidade
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Última atualização: {new Date().toLocaleDateString('pt-BR')}
                        </p>
                    </ScrollFadeIn>
                </div>
            </section>

            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6 max-w-4xl">
                    <ScrollFadeIn>
                        <div className="prose prose-lg max-w-none text-text-muted space-y-8">

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">1. Introdução</h2>
                                <p>
                                    A Capybara Holding valoriza a privacidade dos seus usuários e clientes. Esta Política de Privacidade descreve
                                    como coletamos, usamos, armazenamos e protegemos as suas informações pessoais quando você utiliza o nosso
                                    site ou contrata nossos serviços.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">2. Coleta de Dados</h2>
                                <p>Podemos coletar as seguintes informações:</p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li><strong>Dados de Contato:</strong> Nome, e-mail, telefone (WhatsApp), fornecidos ativamente por você através de links ou formulários.</li>
                                    <li><strong>Dados de Navegação:</strong> Informações sobre seu dispositivo, endereço IP, navegador e páginas acessadas (via cookies analíticos anonimizados).</li>
                                    <li><strong>Dados Contratuais:</strong> Informações de faturamento e dados empresariais necessários para a elaboração de contratos governamentais (Gov.br).</li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">3. Uso das Informações</h2>
                                <p>Os dados coletados são utilizados exclusivamente para as seguintes finalidades:</p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li>Entrar em contato para responder a orçamentos e dúvidas.</li>
                                    <li>Formalizar propostas comerciais, contratos e faturamentos (Nota Fiscal).</li>
                                    <li>Melhorar continuamente a experiência de navegação no site.</li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">4. Proteção e Compartilhamento</h2>
                                <p>
                                    <strong>Nós não vendemos, alugamos ou comercializamos seus dados pessoais.</strong> Eles são armazenados
                                    em ambientes virtuais seguros e controlados. O compartilhamento ocorre apenas com prestadores de serviços
                                    estritamente necessários para a operação (como plataformas de emissão de notas fiscais ou serviços cloud),
                                    que também são submetidos a rigorosas leis de proteção de dados (LGPD).
                                </p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">5. Direitos do Titular (LGPD)</h2>
                                <p>De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de:</p>
                                <ul className="list-disc pl-6 space-y-2 mt-2">
                                    <li>Solicitar acesso aos dados que temos sobre você.</li>
                                    <li>Requerer correções de dados incompletos ou desatualizados.</li>
                                    <li>Solicitar a exclusão de seus dados pessoais das nossas bases.</li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-text mb-4">6. Contato</h2>
                                <p>
                                    Caso tenha qualquer dúvida sobre esta política ou deseje exercer seus direitos,
                                    entre em contato conosco através do e-mail: <a href="mailto:contato@capybaraholding.com.br" className="text-primary hover:underline">contato@capybaraholding.com.br</a>.
                                </p>
                            </div>

                        </div>
                    </ScrollFadeIn>
                </div>
            </section>
        </div>
    )
}
