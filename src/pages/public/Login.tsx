import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShieldAlert, ArrowRight, Loader2, Fingerprint, ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { Helmet } from 'react-helmet-async'
import HCaptcha from '@hcaptcha/react-hcaptcha'

export function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [captchaToken, setCaptchaToken] = useState<string | null>(null)
    const navigate = useNavigate()
    
    const HCAPTCHA_SITE_KEY = import.meta.env.VITE_HCAPTCHA_SITE_KEY || ''

    useEffect(() => {
        // Redirect if user is already logged in or after clicking the magic link
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (session) {
                redirectUser(session.user.email)
            }
        }
        checkSession()

        // Listen for authentication changes (e.g., successful login via Magic Link)
        const { data: authListener } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (event === 'SIGNED_IN' && session) {
                    redirectUser(session.user.email)
                }
            }
        )

        return () => {
            authListener.subscription.unsubscribe()
        }
    }, [navigate])

    const redirectUser = (email?: string) => {
        if (email === import.meta.env.VITE_ADMIN_EMAIL) {
            navigate('/admin')
        } else {
            navigate('/cliente')
        }
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || !password) return

        // Verificar hCaptcha
        if (!captchaToken) {
            toast.error('Complete o CAPTCHA')
            setLoading(false)
            return
        }

        setLoading(true)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
                options: {
                    captchaToken
                }
            })

            if (error) {
                toast.error('Credenciais Inválidas', { description: 'Verifique seu e-mail e senha e tente novamente.' })
                return
            }

            // If successful, the onAuthStateChange listener in useEffect will handle the redirect.
            toast.success('Acesso Autorizado', { description: 'Iniciando protocolo de redirecionamento...' })
        } catch (err) {
            toast.error('Falha Crítica no Sistema.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex bg-white font-sans selection:bg-primary/30 selection:text-primary" style={{ height: '100dvh', overflow: 'hidden' }}>
            <style>{`html, body { overflow: hidden !important; margin: 0; padding: 0; height: 100dvh; }`}</style>
            <Helmet>
                <title>Acesso Restrito | Capybara Holding</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

            {/* LEFT COLUMN: BRAND & AUTHORITY (70%) - HIDDEN ON MOBILE */}
            <div className="hidden lg:flex w-[65%] xl:w-[70%] bg-gray-50 border-r border-gray-200 border-dashed relative flex-col justify-between p-12 lg:p-16" style={{ overflow: 'hidden' }}>

                {/* Mathematical Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_80%_80%_at_50%_40%,#000_20%,transparent_100%)] pointer-events-none"></div>

                {/* Animated Gradient Orbs (Depth & Vibe) */}
                <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none animate-pulse duration-10000 mix-blend-normal"></div>
                <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse duration-10000 mix-blend-normal" style={{ animationDelay: '1s' }}></div>

                {/* Top: Logo & Back */}
                <div className="relative z-10 animate-in fade-in slide-in-from-top-12 duration-1000 flex items-start justify-between pr-8">
                    <img
                        src="/logo.png"
                        alt="Capybara Holding"
                        className="h-24 xl:h-32 w-auto object-contain transition-transform hover:scale-105 duration-500"
                    />
                    <Link to="/" className="flex items-center gap-2 px-4 py-2 mt-4 rounded-full bg-white/50 hover:bg-white text-gray-700 font-semibold text-sm shadow-sm backdrop-blur-md transition-all hover:scale-105">
                        <ArrowLeft size={16} /> Voltar ao Site
                    </Link>
                </div>

                {/* Center: Massive Brutalist Typography */}
                <div className="relative z-10 max-w-4xl pt-12 pb-24">
                    <h1 className="text-6xl xl:text-7xl 2xl:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] text-balance">
                        ARQUITETURA <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-purple-600 to-primary">DIGITAL</span> <br />
                        DE ELITE.
                    </h1>
                    <p className="mt-8 text-xl xl:text-2xl text-gray-600 font-light max-w-2xl leading-relaxed border-l-2 border-primary pl-6">
                        Você está acessando o núcleo de controle da Capybara Holding. Projetos, automações e escopos contratuais protegidos por criptografia state-of-the-art.
                    </p>
                </div>

                {/* Bottom: Meta Info */}
                <div className="relative z-10 hidden md:flex items-center gap-12 text-xs font-mono tracking-widest text-gray-400">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        SYSTEM ONLINE
                    </div>
                    <div>ENCRYPTION: AES-256</div>
                    <div>VERSION: NEXT-GEN</div>
                </div>
            </div>

            {/* RIGHT COLUMN: ACCESS TERMINAL (30%) */}
            <div className="w-full lg:w-[35%] xl:w-[30%] bg-white flex flex-col justify-center relative" style={{ overflow: 'hidden' }}>

                {/* Mobile Logo Fallback */}
                <div className="absolute top-8 left-8 lg:hidden z-20 flex flex-col gap-4">
                    <img src="/logo.png" alt="Capybara Logo" className="h-12 w-auto" />
                    <Link to="/" className="flex items-center gap-2 text-sm text-gray-500 font-medium hover:text-primary transition-colors">
                        <ArrowLeft size={16} /> Voltar ao Site
                    </Link>
                </div>

                <div className="w-full max-w-[420px] mx-auto px-8 sm:px-12 relative z-10 animate-in fade-in slide-in-from-right-8 duration-700">
                    <div className="space-y-10">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-gray-50 border border-gray-200 rounded-sm flex items-center justify-center shadow-inner">
                                    <Fingerprint className="w-5 h-5 text-gray-500" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Autenticação</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium tracking-wide">
                                INSIRA SUAS CREDENCIAIS MAGNÉTICAS
                            </p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-8">
                            <div className="space-y-2 group">
                                <label htmlFor="email" className="text-xs font-mono font-semibold tracking-wider text-gray-500 uppercase group-focus-within:text-primary transition-colors">
                                    Endereço de Protocolo (E-mail)
                                </label>
                                <div className="relative">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 group-focus-within:bg-primary transition-colors"></div>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full h-14 pl-6 pr-4 bg-white border-y border-r border-gray-200 rounded-none text-gray-900 text-lg placeholder:text-gray-400 focus:border-primary/50 focus:ring-0 transition-all outline-hidden rounded-r-sm"
                                        placeholder="nome@corporacao.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 group">
                                <label htmlFor="password" className="text-xs font-mono font-semibold tracking-wider text-gray-500 uppercase group-focus-within:text-primary transition-colors">
                                    Chave de Criptografia (Senha)
                                </label>
                                <div className="relative">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 group-focus-within:bg-primary transition-colors"></div>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full h-14 pl-6 pr-4 bg-white border-y border-r border-gray-200 rounded-none text-gray-900 text-lg placeholder:text-gray-400 focus:border-primary/50 focus:ring-0 transition-all outline-hidden rounded-r-sm"
                                        placeholder="••••••••••••"
                                    />
                                </div>
                            </div>

                            {/* hCaptcha */}
                            <div className="flex justify-center py-2">
                                <HCaptcha
                                    sitekey={HCAPTCHA_SITE_KEY}
                                    onVerify={(token) => setCaptchaToken(token)}
                                    onExpire={() => setCaptchaToken(null)}
                                    theme="light"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-14 bg-black hover:bg-zinc-800 text-white font-bold text-sm tracking-widest uppercase rounded-sm flex justify-between items-center px-6 transition-all shadow-[0_0_40px_rgba(0,0,0,0.05)] hover:shadow-[0_0_60px_rgba(0,0,0,0.1)] group"
                                disabled={loading || !email}
                            >
                                {loading ? (
                                    <span className="flex items-center gap-3 mx-auto">
                                        <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                                        Processando...
                                    </span>
                                ) : (
                                    <>
                                        <span>Validar Identidade</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </Button>
                        </form>

                    </div>

                    <div className="mt-16 flex items-center gap-2 text-xs font-mono text-gray-400 opacity-80">
                        <ShieldAlert size={12} />
                        <span>PORTAL RESTRITO • AES-256</span>
                    </div>

                </div>
            </div>
        </div>
    )
}
