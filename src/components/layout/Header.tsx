import { useLocation } from 'react-router-dom';

export function Header() {
    const location = useLocation();
    const path = location.pathname;

    const getBreadcrumb = () => {
        switch (path) {
            case '/': return 'Dashboard';
            case '/clients': return 'Clientes';
            case '/projects': return 'Projetos';
            case '/payments': return 'Pagamentos';
            case '/budgets': return 'Orçamentos';
            case '/receipts': return 'Recibos';
            case '/maintenance': return 'Manutenção';
            case '/profile': return 'Meu Perfil';
            default: return path.replace('/', '');
        }
    };

    const getSubtext = () => {
        switch (path) {
            case '/': return 'Visão geral do seu negócio';
            case '/clients': return 'Gerencie sua base de clientes';
            case '/projects': return 'Acompanhe seus projetos';
            case '/payments': return 'Controle de receitas e previsões';
            case '/budgets': return 'Crie e gerencie propostas comerciais';
            case '/receipts': return 'Gere recibos profissionais';
            case '/maintenance': return 'Contratos de manutenção mensal dos sites';
            case '/profile': return 'Suas informações e configurações';
            default: return '';
        }
    };

    return (
        <header className="mb-8">
            <h2 className="text-2xl font-bold font-heading text-gray-800">{getBreadcrumb()}</h2>
            <p className="text-sm text-muted-foreground">{getSubtext()}</p>
        </header>
    );
}
