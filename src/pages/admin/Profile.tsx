import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Sun, Moon, Edit3, Save, X, Upload, Shield, ShieldCheck } from "lucide-react"
import { useStore } from "@/lib/store"
import { useState, useEffect, useRef } from "react"
import { toast } from "sonner"
import { DataBackup } from "@/features/profile/components/DataBackup"

// Formata CPF (000.000.000-00) ou CNPJ (00.000.000/0001-00) automaticamente
function formatCpfCnpj(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 14);
    if (digits.length <= 11) {
        return digits
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    return digits
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

// Formata telefone: (11) 9999-9999 ou (11) 99999-9999
function formatPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 10) {
        return digits
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{4})(\d{1,4})$/, '$1-$2');
    }
    return digits
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

const COMPANY_INFO = {
    name: 'Capybara Holding',
    cpf_cnpj: '', // preencher
    email: 'contato@capybaraholding.com.br',
    phone: '', // preencher
    address: '',
    pixKey: '',
    pixKeyType: 'Email' as const,
    bankInfo: '',
    logoUrl: '/logo.png',
}

export default function ProfilePage() {
    const { profile, setProfile, theme, setTheme } = useStore();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState(profile);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setForm(profile);
    }, [profile]);

    const displayProfile = {
        ...COMPANY_INFO,
        ...Object.fromEntries(
            Object.entries(profile).filter(([, v]) => v !== '' && v !== null && v !== undefined)
        )
    };

    const handleChange = (field: string, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        setProfile(form);
        setEditing(false);
        toast.success('Perfil atualizado com sucesso!');
    };

    const handleCancel = () => {
        setForm(profile);
        setEditing(false);
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 500 * 1024) { toast.error('Imagem muito grande. Máx 500KB.'); return; }
        const reader = new FileReader();
        reader.onloadend = () => {
            setForm(prev => ({ ...prev, logoUrl: reader.result as string }));
            toast.info('Logo atualizada! Clique em Salvar para confirmar.');
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold font-heading flex items-center gap-2">
                    <Building2 className="h-8 w-8 text-primary" />
                    Perfil da Empresa
                </h1>
                <p className="text-muted-foreground mt-1">Dados que aparecem nos orçamentos, recibos e documentos.</p>
            </div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="profile">Perfil da Empresa</TabsTrigger>
                    <TabsTrigger value="settings">Configurações</TabsTrigger>
                </TabsList>

                {/* ── PROFILE TAB ── */}
                <TabsContent value="profile">
                    <Card className="overflow-hidden">
                        {/* Banner with name inside */}
                        <div className="h-28 bg-linear-to-r from-primary/80 via-primary to-accent relative overflow-hidden flex items-end justify-between px-6 pb-4">
                            <div className="absolute inset-0 opacity-20"
                                style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                            {/* Spacer where logo will overlap */}
                            <div className="w-20 shrink-0" />
                            {/* Name in the banner */}
                            <div className="flex-1 ml-4 relative z-10">
                                <h2 className="text-white font-bold text-xl leading-tight drop-shadow">{displayProfile.name}</h2>
                                <p className="text-white/80 text-sm">{displayProfile.email}</p>
                            </div>
                            {/* Edit button in banner */}
                            <div className="relative z-10 pb-0.5">
                                {!editing ? (
                                    <Button variant="outline" size="sm" className="gap-2 bg-white/90 hover:bg-white border-white/50 text-foreground" onClick={() => setEditing(true)}>
                                        <Edit3 className="w-4 h-4" /> Editar
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="gap-2 bg-white/90 hover:bg-white" onClick={handleCancel}>
                                            <X className="w-4 h-4" /> Cancelar
                                        </Button>
                                        <Button size="sm" className="gap-2 bg-white text-primary hover:bg-white/90" onClick={handleSave}>
                                            <Save className="w-4 h-4" /> Salvar
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <CardHeader className="pt-0 pb-4 px-6">
                            <div className="flex items-end gap-4 -mt-10">
                                {/* Logo overlapping banner */}
                                <div className="relative group shrink-0">
                                    <div className="w-20 h-20 rounded-xl border-4 border-background bg-white shadow-md flex items-center justify-center overflow-hidden">
                                        <img
                                            src={displayProfile.logoUrl}
                                            alt="Logo"
                                            className="w-full h-full object-contain p-1"
                                        />
                                    </div>
                                    {editing && (
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Upload className="w-5 h-5 text-white" />
                                        </button>
                                    )}
                                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-6 px-6 pb-6">
                            {editing ? (
                                /* ── EDIT MODE ── */
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Nome / Razão Social</Label>
                                            <Input value={form.name} onChange={e => handleChange('name', e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>CPF / CNPJ</Label>
                                            <Input
                                                value={form.cpf_cnpj}
                                                onChange={e => handleChange('cpf_cnpj', formatCpfCnpj(e.target.value))}
                                                placeholder="000.000.000-00 ou 00.000.000/0001-00"
                                                inputMode="numeric"
                                                maxLength={18}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Email</Label>
                                            <Input type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Telefone / WhatsApp</Label>
                                            <Input
                                                value={form.phone}
                                                onChange={e => handleChange('phone', formatPhone(e.target.value))}
                                                placeholder="(11) 99999-9999"
                                                inputMode="numeric"
                                                maxLength={15}
                                            />
                                        </div>
                                        <div className="space-y-2 sm:col-span-2">
                                            <Label>Endereço</Label>
                                            <Input value={form.address} onChange={e => handleChange('address', e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Chave PIX</Label>
                                            <div className="flex gap-2">
                                                <select
                                                    className="h-10 w-[110px] rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                    value={form.pixKeyType}
                                                    onChange={e => handleChange('pixKeyType', e.target.value)}
                                                >
                                                    {['CPF', 'CNPJ', 'Email', 'Telefone', 'Aleatória'].map(t => <option key={t} value={t}>{t}</option>)}
                                                </select>
                                                <Input className="flex-1" placeholder="Sua chave PIX" value={form.pixKey} onChange={e => handleChange('pixKey', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Dados Bancários (Opcional)</Label>
                                            <Input placeholder="Agência, Conta, Banco..." value={form.bankInfo} onChange={e => handleChange('bankInfo', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                /* ── VIEW MODE ── */
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { label: 'CNPJ / CPF', value: displayProfile.cpf_cnpj || '—' },
                                        { label: 'Telefone / WhatsApp', value: displayProfile.phone || '—' },
                                        { label: 'Endereço', value: displayProfile.address || '—' },
                                        { label: 'Chave PIX', value: displayProfile.pixKey ? `${displayProfile.pixKeyType}: ${displayProfile.pixKey}` : '—' },
                                        { label: 'Dados Bancários', value: displayProfile.bankInfo || '—' },
                                    ].map(item => (
                                        <div key={item.label}>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                                            <p className="text-sm font-medium">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── SETTINGS TAB ── */}
                <TabsContent value="settings">
                    <Card>
                        <CardHeader>
                            <CardTitle>Configurações do Sistema</CardTitle>
                            <CardDescription>Personalize sua experiência.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <Label>Tema</Label>
                                <div className="flex gap-3 max-w-xs">
                                    <Button
                                        variant={theme === 'light' ? 'default' : 'outline'}
                                        className="flex-1 gap-2"
                                        onClick={() => setTheme('light')}
                                    >
                                        <Sun className="h-4 w-4" /> Claro
                                    </Button>
                                    <Button
                                        variant={theme === 'dark' ? 'default' : 'outline'}
                                        className="flex-1 gap-2"
                                        onClick={() => setTheme('dark')}
                                    >
                                        <Moon className="h-4 w-4" /> Escuro
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Moeda Padrão</Label>
                                <Input defaultValue="BRL (R$)" disabled className="max-w-xs" />
                            </div>
                            <div className="pt-4 border-t">
                                <div className="flex items-center gap-3 mb-3">
                                    <ShieldCheck className="h-5 w-5 text-primary" />
                                    <Label className="text-base">Autenticação em Dois Fatores (2FA)</Label>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Adicione uma camada extra de segurança à sua conta usando um aplicativo autenticador (Google Authenticator, Authy, etc.).
                                </p>
                                <Button variant="outline" className="gap-2" disabled>
                                    <Shield className="h-4 w-4" />
                                    Configurar 2FA (Em breve)
                                </Button>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Para ativar, entre em contato com o administrador do sistema.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="mt-6">
                        <DataBackup />
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
