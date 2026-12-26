import { useState, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [logoError, setLogoError] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()

    // Track scroll position for transparent -> solid transition
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleNavClick = (href: string) => {
        setMobileMenuOpen(false);

        if (href.startsWith('/#')) {
            const id = href.split('#')[1];
            if (location.pathname === '/') {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                navigate('/');
                setTimeout(() => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            }
        }
    };

    interface NavLink {
        name: string;
        href?: string;
        isDropdown?: boolean;
        items?: { name: string; href: string }[];
        highlight?: boolean;
    }

    const navLinks: NavLink[] = [
        { name: "Sobre", href: "/#sobre" },
        {
            name: "Soluções",
            isDropdown: true,
            items: [
                { name: "Visão Geral", href: "/#solucoes" },
                { name: "Sites Institucionais", href: "/servicos/sites-institucionais" },
                { name: "Portfólios Profissionais", href: "/servicos/portfolios" },
                { name: "Sistemas & CRMs", href: "/servicos/sistemas-crm" },
                { name: "Catálogo de Templates", href: "/servicos/catalogo" },

            ]
        },
        { name: "Diferenciais", href: "/#diferenciais" },
        { name: "Orçamento", href: "/contato", highlight: true },
    ]

    return (
        <header
            className={cn(
                "fixed left-0 right-0 z-50 flex justify-center transition-all duration-500",
                isScrolled ? "top-4 px-4 sm:px-6 pointer-events-none" : "top-0 px-0 pointer-events-none"
            )}
        >
            <nav
                className={cn(
                    "w-full max-w-7xl flex items-center justify-between transition-all duration-500 relative pointer-events-auto",
                    isScrolled
                        ? "bg-background/85 backdrop-blur-xl border border-primary/20 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-2.5 px-6 md:px-8"
                        : "bg-transparent py-5 px-6 md:px-8"
                )}
            >
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    {logoError ? (
                        <div className={cn(
                            "rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl shadow-md transition-all",
                            isScrolled ? "w-8 h-8 sm:w-10 sm:h-10 text-lg" : "w-10 h-10 sm:w-12 sm:h-12"
                        )}>
                            CH
                        </div>
                    ) : (
                        <img
                            src="/logoone.png"
                            alt="Capybara Holding Logo"
                            className={cn(
                                "w-auto object-contain object-left transition-all duration-500 group-hover:scale-105 shrink-0",
                                isScrolled ? "h-10 sm:h-12 mix-blend-multiply" : "h-12 sm:h-16 drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] filter brightness-110"
                            )}
                            onError={() => setLogoError(true)}
                        />
                    )}
                    <div className="flex flex-col justify-center -ml-1">
                        <span className={cn(
                            "font-black tracking-widest text-lg sm:text-xl leading-none transition-colors duration-500",
                            isScrolled ? "text-text" : "text-white drop-shadow-md"
                        )}>
                            CAPYBARA
                        </span>
                        <span className={cn(
                            "font-medium tracking-[0.2em] text-[11px] sm:text-[13px] leading-none transition-colors duration-500 mt-1",
                            isScrolled ? "text-text-muted font-bold" : "text-white/90 drop-shadow-sm"
                        )}>
                            HOLDING
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <ul className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                {link.isDropdown ? (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger className={cn(
                                            "flex items-center gap-1 text-sm font-medium transition-colors focus:outline-hidden",
                                            isScrolled ? "text-text-muted hover:text-primary" : "text-white/80 hover:text-white drop-shadow-sm"
                                        )}>
                                            {link.name} <ChevronDown size={14} />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            align="center"
                                            className={cn(
                                                "w-64 border-white/10 shadow-2xl mt-3 rounded-2xl p-2 transition-all duration-300 backdrop-blur-2xl",
                                                isScrolled
                                                    ? "bg-white/95 border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
                                                    : "bg-black/80 border-white/10"
                                            )}
                                        >
                                            {link.items?.map((item) => (
                                                <DropdownMenuItem
                                                    key={item.name}
                                                    asChild
                                                    className={cn(
                                                        "cursor-pointer rounded-xl mx-0 my-1 px-4 py-3 font-medium transition-all duration-200",
                                                        isScrolled
                                                            ? "text-text hover:bg-primary/10 focus:bg-primary/10 hover:text-primary focus:text-primary"
                                                            : "text-white/80 hover:bg-white/10 focus:bg-white/10 hover:text-white focus:text-white"
                                                    )}
                                                >
                                                    {item.href.includes('#') ? (
                                                        <button
                                                            onClick={() => handleNavClick(item.href)}
                                                            className="w-full text-left flex items-center justify-between group"
                                                        >
                                                            {item.name}
                                                            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                        </button>
                                                    ) : (
                                                        <Link to={item.href} className="w-full text-left flex items-center justify-between group">
                                                            {item.name}
                                                            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                        </Link>
                                                    )}
                                                </DropdownMenuItem>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                ) : (
                                    (link.href && link.href.includes('#')) ? (
                                        <button
                                            onClick={() => handleNavClick(link.href!)}
                                            className={cn(
                                                "text-sm font-medium transition-colors",
                                                isScrolled ? "text-text-muted hover:text-primary" : "text-white/80 hover:text-white drop-shadow-sm",
                                                link.highlight && "font-bold text-primary border border-primary/30 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all shadow-[0_0_15px_rgba(141,163,120,0.2)]"
                                            )}
                                        >
                                            {link.name}
                                        </button>
                                    ) : (
                                        <Link
                                            to={link.href || "#"}
                                            className={cn(
                                                "text-sm font-medium transition-colors",
                                                isScrolled ? "text-text-muted hover:text-primary" : "text-white/80 hover:text-white drop-shadow-sm",
                                                link.highlight && "font-bold text-primary border border-primary/30 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all shadow-[0_0_15px_rgba(141,163,120,0.2)]"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    )
                                )}
                            </li>
                        ))}
                    </ul>
                    {/* Desktop CTA Buttons */}
                    <div className="flex items-center gap-3 ml-4">
                        <Button variant="ghost" className="font-medium text-text-muted hover:text-primary hover:bg-primary/5" asChild>
                            <Link to="/login">Área do Cliente</Link>
                        </Button>
                        <Button asChild>
                            <a href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20falar%20com%20um%20especialista." target="_blank" rel="noopener noreferrer">Fale Conosco</a>
                        </Button>
                    </div>
                </div>

                {/* Mobile Nav Toggle */}
                <button
                    className="md:hidden text-text p-2 -mr-2 bg-transparent hover:bg-black/5 rounded-full transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <div className={cn(
                    "md:hidden absolute left-0 right-0 bg-background/95 backdrop-blur-xl border border-primary/10 shadow-2xl flex flex-col gap-4 max-h-[80vh] overflow-y-auto pointer-events-auto transition-all duration-300",
                    isScrolled
                        ? "top-full mt-3 rounded-2xl p-5 mx-4"
                        : "top-full mt-0 rounded-b-2xl p-6 border-t border-border/10"
                )}>
                    {navLinks.map((link) => (
                        <div key={link.name} className="flex flex-col border-b border-gray-100 last:border-0 pb-2 mb-2">
                            {link.isDropdown ? (
                                <>
                                    <span className="text-base font-bold text-text py-2">{link.name}</span>
                                    <div className="flex flex-col pl-4 gap-2 mt-1">
                                        {link.items?.map((item) => (
                                            item.href.includes('#') ? (
                                                <button
                                                    key={item.name}
                                                    onClick={() => handleNavClick(item.href)}
                                                    className="text-sm font-medium text-text-muted py-1 text-left"
                                                >
                                                    {item.name}
                                                </button>
                                            ) : (
                                                <Link
                                                    key={item.name}
                                                    to={item.href}
                                                    className="text-sm font-medium text-text-muted py-1"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            )
                                        ))}
                                    </div>
                                </>
                            ) : (
                                (link.href && link.href.includes('#')) ? (
                                    <button
                                        onClick={() => handleNavClick(link.href!)}
                                        className="text-base font-medium text-text py-2 text-left"
                                    >
                                        {link.name}
                                    </button>
                                ) : (
                                    <Link
                                        to={link.href || "#"}
                                        className="text-base font-medium text-text py-2"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            )}
                        </div>
                    ))}
                    <div className="flex flex-col gap-2 mt-2">
                        <Button variant="outline" className="w-full" asChild onClick={() => setMobileMenuOpen(false)}>
                            <Link to="/login">Área do Cliente</Link>
                        </Button>
                        <Button asChild className="w-full">
                            <a href="https://wa.me/5511937507066?text=Olá,%20gostaria%20de%20falar%20com%20um%20especialista." target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>Fale Conosco</a>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    )
}
