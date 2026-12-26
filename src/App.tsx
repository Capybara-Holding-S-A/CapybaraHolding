import { lazy, Suspense, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat"
import { Home as HomeContent } from "@/pages/Home"
import { useStore } from "@/lib/store"
import { ScrollToTop } from "@/components/ScrollToTop"
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import { Toaster } from "@/components/ui/sonner"
import { isSupabaseConfigured } from "@/lib/supabase-config"

// Secondary public pages are loaded only when the visitor opens that route.
const SistemasCRM = lazy(() => import("@/pages/services/SistemasCRM").then(m => ({ default: m.SistemasCRM })))
const Portfolios = lazy(() => import("@/pages/services/Portfolios").then(m => ({ default: m.Portfolios })))
const Institucional = lazy(() => import("@/pages/services/Institucional").then(m => ({ default: m.Institucional })))
const Catalogo = lazy(() => import("@/pages/services/Catalogo").then(m => ({ default: m.Catalogo })))
const PoliticaPrivacidade = lazy(() => import("@/pages/legal/PoliticaPrivacidade").then(m => ({ default: m.PoliticaPrivacidade })))
const GarantiasContratuais = lazy(() => import("@/pages/legal/GarantiasContratuais").then(m => ({ default: m.GarantiasContratuais })))
const Contato = lazy(() => import("@/pages/Contato").then(m => ({ default: m.Contato })))
const TerapiaQuanticaCase = lazy(() => import("@/pages/cases/TerapiaQuantica").then(m => ({ default: m.TerapiaQuanticaCase })))

// The private admin portal, authentication and client area stay out of the public entry bundle.
const AppLayout = lazy(() => import("@/components/admin-layout/AdminLayout"))
const Dashboard = lazy(() => import("@/pages/admin/Dashboard"))
const ClientsPage = lazy(() => import("@/pages/admin/Clients"))
const SitesAnalytics = lazy(() => import("@/pages/admin/SitesAnalytics"))
const ProjectsPage = lazy(() => import("@/pages/admin/Projects"))
const PaymentsPage = lazy(() => import("@/pages/admin/Payments"))
const BudgetsPage = lazy(() => import("@/pages/admin/Budgets"))
const ReceiptsPage = lazy(() => import("@/pages/admin/Receipts"))
const ProfilePage = lazy(() => import("@/pages/admin/Profile"))
const MaintenancePage = lazy(() => import("@/pages/admin/Maintenance"))
const DomainsPage = lazy(() => import("@/pages/admin/Domains"))
const ContractsPage = lazy(() => import("@/pages/admin/Contracts"))
const ExpensesPage = lazy(() => import("@/pages/admin/Expenses"))
const SocialPage = lazy(() => import("@/pages/admin/social/SocialPage"))
const Login = lazy(() => import("@/pages/public/Login").then(m => ({ default: m.Login })))
const ClientDashboard = lazy(() => import("@/pages/client/ClientDashboard").then(m => ({ default: m.ClientDashboard })))

const PublicLayout = () => (
    <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
            <Outlet />
        </main>
        <Footer />
        <WhatsAppFloat />
    </div>
)

function RouteLoading() {
    return (
        <main className="min-h-[50vh] flex items-center justify-center px-6" aria-live="polite">
            <span className="text-sm text-muted-foreground">Carregando página...</span>
        </main>
    )
}

function SupabaseUnavailable() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-background px-6 py-16">
            <section className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <span className="text-xl font-semibold">!</span>
                </div>
                <h1 className="text-2xl font-semibold tracking-tight">Área temporariamente indisponível</h1>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    O portal administrativo e a área do cliente serão liberados quando a infraestrutura
                    de dados estiver configurada. O site institucional continua disponível normalmente.
                </p>
                <a href="/" className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                    Voltar ao site
                </a>
            </section>
        </main>
    )
}

export default function App() {
    const theme = useStore(state => state.theme)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    return (
        <HelmetProvider>
            <BrowserRouter>
                <ScrollToTop />
                <Suspense fallback={<RouteLoading />}>
                    <Routes>
                        <Route element={<PublicLayout />}>
                            <Route path="/" element={<HomeContent />} />
                            <Route path="/cases/terapia-quantica" element={<TerapiaQuanticaCase />} />
                            <Route path="/servicos/sistemas-crm" element={<SistemasCRM />} />
                            <Route path="/servicos/portfolios" element={<Portfolios />} />
                            <Route path="/servicos/sites-institucionais" element={<Institucional />} />
                            <Route path="/servicos/catalogo" element={<Catalogo />} />
                            <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
                            <Route path="/contratos-e-garantias" element={<GarantiasContratuais />} />
                            <Route path="/contato" element={<Contato />} />
                        </Route>

                        {!isSupabaseConfigured ? (
                            <>
                                <Route path="/login" element={<SupabaseUnavailable />} />
                                <Route path="/cliente" element={<SupabaseUnavailable />} />
                                <Route path="/admin/*" element={<SupabaseUnavailable />} />
                            </>
                        ) : (
                            <>
                                <Route path="/login" element={<Login />} />
                                <Route path="/cliente" element={<ClientDashboard />} />
                                <Route path="/admin" element={<AppLayout />}>
                                    <Route index element={<Dashboard />} />
                                    <Route path="clients" element={<ClientsPage />} />
                                    <Route path="projects" element={<ProjectsPage />} />
                                    <Route path="contracts" element={<ContractsPage />} />
                                    <Route path="payments" element={<PaymentsPage />} />
                                    <Route path="budgets" element={<BudgetsPage />} />
                                    <Route path="receipts" element={<ReceiptsPage />} />
                                    <Route path="maintenance" element={<MaintenancePage />} />
                                    <Route path="domains" element={<DomainsPage />} />
                                    <Route path="social" element={<SocialPage />} />
                                    <Route path="expenses" element={<ExpensesPage />} />
                                    <Route path="analytics" element={<SitesAnalytics />} />
                                    <Route path="profile" element={<ProfilePage />} />
                                </Route>
                            </>
                        )}

                        <Route path="*" element={<div className="p-4 text-center mt-20 text-xl font-bold">Página não encontrada</div>} />
                    </Routes>
                </Suspense>
                <Toaster richColors position="top-right" />
            </BrowserRouter>
        </HelmetProvider>
    )
}
