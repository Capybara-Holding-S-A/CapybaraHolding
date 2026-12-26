import { useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat"
import { Home as HomeContent } from "@/pages/Home"
import { useStore } from "@/lib/store"
import { SistemasCRM } from "@/pages/services/SistemasCRM"
import { Portfolios } from "@/pages/services/Portfolios"
import { Institucional } from "@/pages/services/Institucional"
import { Catalogo } from "@/pages/services/Catalogo"
import { PoliticaPrivacidade } from "@/pages/legal/PoliticaPrivacidade"
import { GarantiasContratuais } from "@/pages/legal/GarantiasContratuais"
import { Contato } from "@/pages/Contato"
import { ScrollToTop } from "@/components/ScrollToTop"
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import { Toaster } from "@/components/ui/sonner"
import { isSupabaseConfigured } from "@/lib/supabase"

// Admin / Orça Imports
import AppLayout from "@/components/admin-layout/AdminLayout"
import Dashboard from "@/pages/admin/Dashboard"
import ClientsPage from "@/pages/admin/Clients"
import SitesAnalytics from "@/pages/admin/SitesAnalytics"
import ProjectsPage from "@/pages/admin/Projects"
import PaymentsPage from "@/pages/admin/Payments"
import BudgetsPage from "@/pages/admin/Budgets"
import ReceiptsPage from "@/pages/admin/Receipts"
import ProfilePage from "@/pages/admin/Profile"
import MaintenancePage from "@/pages/admin/Maintenance"
import DomainsPage from "@/pages/admin/Domains"
import ContractsPage from "@/pages/admin/Contracts"
import ExpensesPage from "@/pages/admin/Expenses"
import SocialPage from "@/pages/admin/social/SocialPage"

// Authentication and client portal
import { Login } from "@/pages/public/Login"
import { ClientDashboard } from "@/pages/client/ClientDashboard"
import { TerapiaQuanticaCase } from "@/pages/cases/TerapiaQuantica"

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
                <Routes>
                    {/* --- PUBLIC SITE --- */}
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

                    {/* Private routes are intentionally disabled until a real database exists. */}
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

                    {/* 404 */}
                    <Route path="*" element={<div className="p-4 text-center mt-20 text-xl font-bold">Página não encontrada</div>} />
                </Routes>
                <Toaster richColors position="top-right" />
            </BrowserRouter>
        </HelmetProvider>
    )
}
