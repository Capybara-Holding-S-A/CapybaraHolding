import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { useStore, type Client } from "@/lib/store"
import { toast } from "sonner"
import { ClientAccessDialog } from "./ClientAccessDialog"
import { KeyRound, Building2, User, StickyNote, Code2, Megaphone, Smartphone, Instagram, Facebook, Linkedin, Youtube, Twitter } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface ClientFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingClient?: Client | null;
}

const ALL_SERVICE_TAGS = [
    { id: 'devweb', label: 'DevWeb (Sites)', icon: Code2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10', activeColor: 'border-emerald-200 dark:border-emerald-500/30' },
    { id: 'app', label: 'App Mobile', icon: Smartphone, color: 'text-blue-600 bg-blue-50 dark:bg-blue-500/10', activeColor: 'border-blue-200 dark:border-blue-500/30' },
    { id: 'social-media', label: 'Social Media', icon: Megaphone, color: 'text-violet-600 bg-violet-50 dark:bg-violet-500/10', activeColor: 'border-violet-200 dark:border-violet-500/30' },
] as const;

const PLATFORMS = ['instagram', 'facebook', 'tiktok', 'linkedin', 'youtube', 'twitter'] as const;

export function ClientForm({ open, onOpenChange, editingClient }: ClientFormProps) {
    const [name, setName] = useState('');
    const [cpfCnpj, setCpfCnpj] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [active, setActive] = useState(true);
    const [notes, setNotes] = useState('');
    const [contactPerson, setContactPerson] = useState('');
    const [site, setSite] = useState('');
    const [origin, setOrigin] = useState('');
    const [accessDialogOpen, setAccessDialogOpen] = useState(false);
    const [serviceTags, setServiceTags] = useState<string[]>(['devweb']);
    
    const [socialPlatforms, setSocialPlatforms] = useState<string[]>([]);
    const [socialHandles, setSocialHandles] = useState<Record<string, string>>({});
    const [primaryGoal, setPrimaryGoal] = useState('');
    const [postFrequency, setPostFrequency] = useState('');
    const [targetAudience, setTargetAudience] = useState('');
    const [brandHashtags, setBrandHashtags] = useState<string[]>([]);
    const [reportFrequency, setReportFrequency] = useState('');
    const [mainPlatform, setMainPlatform] = useState('');
    const [_savingProfile, setSavingProfile] = useState(false);

    const { addClient, updateClient } = useStore();

    useEffect(() => {
        if (editingClient) {
            setName(editingClient.name);
            setCpfCnpj(editingClient.cpf_cnpj);
            setEmail(editingClient.email);
            setPhone(editingClient.phone);
            setCity(editingClient.city);
            setState(editingClient.state);
            setActive(editingClient.status === 'Ativo');
            setNotes(editingClient.notes || '');
            setContactPerson(editingClient.contactPerson || '');
            setSite(editingClient.site || '');
            setOrigin(editingClient.origin || '');
            setServiceTags(editingClient.serviceTags?.length ? editingClient.serviceTags : ['devweb']);
            
            if (editingClient.serviceTags?.includes('social-media')) {
                const dbClientId = editingClient.supabaseId || editingClient.id;
                loadSocialProfile(dbClientId);
            }
        } else {
            resetForm();
        }
    }, [editingClient, open]);

    const loadSocialProfile = async (clientId: string) => {
        const { data } = await supabase
            .from('cliente_social_profiles')
            .select('*')
            .eq('client_id', clientId)
            .single();
        
        if (data) {
            setSocialPlatforms(data.platforms || []);
            setSocialHandles(data.handles || {});
            setPrimaryGoal(data.primary_goal || '');
            setPostFrequency(data.post_frequency || '');
            setTargetAudience(data.target_audience || '');
            setBrandHashtags(data.brand_hashtags || []);
            setReportFrequency(data.report_frequency || '');
            setMainPlatform(data.main_platform || '');
        }
    };

    const resetForm = () => {
        setName('');
        setCpfCnpj('');
        setEmail('');
        setPhone('');
        setCity('');
        setState('');
        setActive(true);
        setNotes('');
        setContactPerson('');
        setSite('');
        setOrigin('');
        setServiceTags(['devweb']);
        setSocialPlatforms([]);
        setSocialHandles({});
        setPrimaryGoal('');
        setPostFrequency('');
        setTargetAudience('');
        setBrandHashtags([]);
        setReportFrequency('');
        setMainPlatform('');
    };

    const toggleServiceTag = (tagId: string) => {
        setServiceTags(prev => {
            if (prev.includes(tagId)) {
                if (tagId === 'devweb' && prev.filter(t => t !== 'devweb').length === 0) return prev;
                return prev.filter(t => t !== tagId);
            }
            return [...prev, tagId];
        });
    };

    const saveSocialProfile = async (clientId: string) => {
        if (!serviceTags.includes('social-media') || !clientId) return;
        
        setSavingProfile(true);
        try {
            const { data: existing } = await supabase
                .from('cliente_social_profiles')
                .select('id')
                .eq('client_id', clientId)
                .maybeSingle();

            const profileData = {
                client_id: clientId,
                platforms: socialPlatforms,
                handles: socialHandles,
                primary_goal: primaryGoal || null,
                post_frequency: postFrequency || null,
                target_audience: targetAudience || null,
                brand_hashtags: brandHashtags,
                report_frequency: reportFrequency || null,
                main_platform: mainPlatform || null,
            };

            if (existing) {
                await supabase.from('cliente_social_profiles').update(profileData).eq('client_id', clientId);
            } else {
                await supabase.from('cliente_social_profiles').insert(profileData);
            }
        } catch (e) {
            console.error('Error saving social profile:', e);
        } finally {
            setSavingProfile(false);
        }
    };

    const handleSubmit = async () => {
        if (!name || !email || !phone) {
            toast.error('Preencha os campos obrigatórios.');
            return;
        }

        const clientData = {
            name,
            cpf_cnpj: cpfCnpj,
            email,
            phone,
            address: '',
            city,
            state,
            type: (cpfCnpj.length > 14 ? 'PJ' : 'PF') as 'PF' | 'PJ',
            status: active ? 'Ativo' : 'Inativo',
            contactPerson,
            site,
            notes,
            origin,
            serviceTags,
        };

        if (editingClient) {
            await updateClient(editingClient.id, clientData as any);
            const dbClientId = editingClient.supabaseId || editingClient.id;
            await saveSocialProfile(dbClientId);
            toast.success('Cliente atualizado com sucesso!');
            resetForm();
            onOpenChange(false);
        } else {
            await addClient(clientData as any);
            toast.success('Cliente adicionado com sucesso!');
            resetForm();
            onOpenChange(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[850px] max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-2xl border border-border/50 shadow-2xl p-6" onPointerDownOutside={(e) => e.preventDefault()}>
                <DialogHeader className="pb-4 border-b">
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                        {editingClient ? <Building2 className="w-6 h-6 text-primary" /> : <User className="w-6 h-6 text-primary" />}
                        {editingClient ? 'Editar Cliente' : 'Novo Cliente'}
                    </DialogTitle>
                    <DialogDescription className="text-base mt-2">
                        {editingClient ? 'Atualize as informações completas deste cliente.' : 'Preencha os dados do cliente para adicioná-lo à sua base.'}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Label htmlFor="name" className="font-medium">Nome Completo / Empresa *</Label>
                                <Input id="name" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="Ex: Acme Corp" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contactPerson" className="font-medium">Pessoa de Contato</Label>
                                <Input id="contactPerson" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="Ex: Mariana Silva (Gerente)" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Label htmlFor="cpf_cnpj" className="font-medium">CPF ou CNPJ</Label>
                                <Input id="cpf_cnpj" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="00.000.000/0000-00" value={cpfCnpj} onChange={(e) => setCpfCnpj(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="site" className="font-medium">Site Institucional / URL</Label>
                                <Input id="site" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="https://" value={site} onChange={(e) => setSite(e.target.value)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="font-medium">Email de Contato *</Label>
                                <Input id="email" type="email" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="contato@empresa.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="font-medium">Telefone / WhatsApp *</Label>
                                <Input id="phone" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="(00) 00000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-5 pt-2">
                            <div className="space-y-2">
                                <Label htmlFor="city" className="font-medium">Cidade</Label>
                                <Input id="city" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="São Paulo" value={city} onChange={(e) => setCity(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="state" className="font-medium">Estado</Label>
                                <Input id="state" className="bg-muted/30 focus-visible:bg-background transition-colors" placeholder="SP" value={state} onChange={(e) => setState(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="origin" className="font-medium">Origem (Como te achou?)</Label>
                                <Select value={origin} onValueChange={setOrigin}>
                                    <SelectTrigger className="bg-muted/30 focus:bg-background transition-colors">
                                        <SelectValue placeholder="Selecione..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Indicacao">Indicação</SelectItem>
                                        <SelectItem value="Instagram">Instagram</SelectItem>
                                        <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                                        <SelectItem value="Google">Google / SEO</SelectItem>
                                        <SelectItem value="Outro">Outros Canais</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border rounded-xl p-5 shadow-sm space-y-4">
                        <div className="flex items-center gap-2 pb-2 border-b text-sm font-medium text-muted-foreground">
                            <StickyNote className="w-4 h-4" /> Informações Internas
                        </div>

                        <div className="space-y-3">
                            <Label className="font-medium">Serviços Contratados</Label>
                            <p className="text-xs text-muted-foreground">Marque os serviços ativos para este cliente. O painel do cliente se adapta automaticamente.</p>
                            <div className="flex flex-wrap gap-3">
                                {ALL_SERVICE_TAGS.map(tag => {
                                    const isActive = serviceTags.includes(tag.id);
                                    const Icon = tag.icon;
                                    return (
                                        <button
                                            key={tag.id}
                                            type="button"
                                            onClick={() => toggleServiceTag(tag.id)}
                                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
                                                isActive
                                                    ? `${tag.color} ${tag.activeColor} shadow-sm`
                                                    : 'bg-muted/20 border-border/50 text-muted-foreground hover:border-muted hover:bg-muted/30'
                                            }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                            <span className="font-semibold text-sm">{tag.label}</span>
                                            {isActive && (
                                                <span className="ml-1 w-2 h-2 rounded-full bg-current opacity-60" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex items-center justify-between bg-muted/20 p-4 rounded-lg border border-border/50">
                            <div>
                                <Label htmlFor="status" className="text-base font-semibold">Status Operacional do Cliente</Label>
                                <p className="text-sm text-muted-foreground">Desabilitar ocultará o cliente de alguns relatórios.</p>
                            </div>
                            <Switch id="status" checked={active} onCheckedChange={setActive} className="scale-110" />
                        </div>

                        <div className="space-y-2 pt-2">
                            <Label htmlFor="notes" className="font-medium">Observações e Histórico (Opcional)</Label>
                            <Textarea
                                id="notes"
                                placeholder="Descreva aqui informações importantes como histórico da negociação, tecnologias no stack do cliente..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="min-h-[100px] bg-muted/30 focus-visible:bg-background transition-colors resize-none"
                            />
                        </div>
                    </div>

                    {serviceTags.includes('social-media') && (
                        <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-xl p-5 shadow-sm space-y-4">
                            <div className="flex items-center gap-2 pb-2 border-b border-violet-200 dark:border-violet-800 text-sm font-medium text-violet-700 dark:text-violet-300">
                                <Megaphone className="w-4 h-4" /> Perfil Social Media
                            </div>

                            <div className="space-y-3">
                                <Label className="font-medium">Redes Sociais Ativas</Label>
                                <div className="flex flex-wrap gap-2">
                                    {PLATFORMS.map(platform => {
                                        const isActive = socialPlatforms.includes(platform);
                                        return (
                                            <button
                                                key={platform}
                                                type="button"
                                                onClick={() => setSocialPlatforms(prev => 
                                                    prev.includes(platform) 
                                                        ? prev.filter(p => p !== platform)
                                                        : [...prev, platform]
                                                )}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all text-sm ${
                                                    isActive
                                                        ? 'border-violet-500 bg-violet-100 dark:bg-violet-800 text-violet-700 dark:text-violet-300'
                                                        : 'border-border/50 bg-muted/20 text-muted-foreground hover:border-muted'
                                                }`}
                                            >
                                                {platform === 'instagram' && <Instagram className="w-4 h-4" />}
                                                {platform === 'facebook' && <Facebook className="w-4 h-4" />}
                                                {platform === 'linkedin' && <Linkedin className="w-4 h-4" />}
                                                {platform === 'youtube' && <Youtube className="w-4 h-4" />}
                                                {platform === 'twitter' && <Twitter className="w-4 h-4" />}
                                                <span className="capitalize">{platform}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {socialPlatforms.length > 0 && (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        {socialPlatforms.map(platform => (
                                            <div key={platform} className="space-y-2">
                                                <Label className="text-xs capitalize">@{platform}</Label>
                                                <Input
                                                    placeholder={`@suamarca`}
                                                    value={socialHandles[platform] || ''}
                                                    onChange={(e) => setSocialHandles(prev => ({ ...prev, [platform]: e.target.value }))}
                                                    className="bg-white dark:bg-background"
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-xs">Objetivo Principal</Label>
                                            <Select value={primaryGoal} onValueChange={setPrimaryGoal}>
                                                <SelectTrigger className="bg-white dark:bg-background"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="awareness">Awareness (Marca)</SelectItem>
                                                    <SelectItem value="vendas">Vendas</SelectItem>
                                                    <SelectItem value="engajamento">Engajamento</SelectItem>
                                                    <SelectItem value="comunidade">Comunidade</SelectItem>
                                                    <SelectItem value="trafego">Tráfego</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-xs">Frequência de Posts</Label>
                                            <Select value={postFrequency} onValueChange={setPostFrequency}>
                                                <SelectTrigger className="bg-white dark:bg-background"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="1x">1x por semana</SelectItem>
                                                    <SelectItem value="2x">2x por semana</SelectItem>
                                                    <SelectItem value="3x">3x por semana</SelectItem>
                                                    <SelectItem value="5x">5x por semana</SelectItem>
                                                    <SelectItem value="daily">Diário</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-xs">Rede Principal</Label>
                                            <Select value={mainPlatform} onValueChange={setMainPlatform}>
                                                <SelectTrigger className="bg-white dark:bg-background"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                                <SelectContent>
                                                    {socialPlatforms.map(p => (
                                                        <SelectItem key={p} value={p} className="capitalize">{p}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-xs">Periodicidade de Relatórios</Label>
                                            <Select value={reportFrequency} onValueChange={setReportFrequency}>
                                                <SelectTrigger className="bg-white dark:bg-background"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="semanal">Semanal</SelectItem>
                                                    <SelectItem value="quinzenal">Quinzenal</SelectItem>
                                                    <SelectItem value="mensal">Mensal</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-xs">Público-alvo</Label>
                                        <Textarea
                                            placeholder="Ex: Mulheres, 25-45 anos, interessadas em..."
                                            value={targetAudience}
                                            onChange={(e) => setTargetAudience(e.target.value)}
                                            className="bg-white dark:bg-background min-h-[80px]"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-xs">Hashtags de Marca (separadas por vírgula)</Label>
                                        <Input
                                            placeholder="#marca, #produto, #categoria"
                                            value={brandHashtags.join(', ')}
                                            onChange={(e) => setBrandHashtags(e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
                                            className="bg-white dark:bg-background"
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>

                <DialogFooter className="flex items-center justify-between sm:justify-between border-t pt-4 mt-2">
                    <div>
                        {editingClient && (
                            <Button variant="outline" onClick={() => setAccessDialogOpen(true)} className="gap-2 text-primary border-primary/30 hover:bg-primary/5 hover:text-primary">
                                <KeyRound className="h-4 w-4" /> Gerenciar Senhas
                            </Button>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancelar</Button>
                        <Button onClick={handleSubmit} className="px-6 shadow-md transition-all hover:scale-105">{editingClient ? 'Atualizar Cliente' : 'Salvar Novo Cliente'}</Button>
                    </div>
                </DialogFooter>
            </DialogContent>
            {editingClient && (
                <ClientAccessDialog
                    open={accessDialogOpen}
                    onOpenChange={setAccessDialogOpen}
                    clientId={editingClient.id}
                    clientName={name}
                    clientEmail={email}
                />
            )}
        </Dialog>
    )
}
