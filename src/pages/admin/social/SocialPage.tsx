import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Megaphone, Plus, Edit2, Trash2, Calendar, TrendingUp, Users, Loader2, Search, BarChart3, FileText, Settings } from "lucide-react"

interface SocialPost {
    id: string
    client_id: string
    title: string | null
    caption: string | null
    image_url: string | null
    platform: string
    scheduled_date: string | null
    scheduled_time: string | null
    status: string
    published_date: string | null
    metrics: any
    created_at: string
}

const PLATFORMS = ['instagram', 'facebook', 'tiktok', 'linkedin', 'youtube', 'twitter']
const STATUSES = ['rascunho', 'agendado', 'publicado', 'removido']

const getPlatformColor = (p: string) => {
    const colors: Record<string, string> = {
        instagram: 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400',
        facebook: 'bg-blue-600',
        tiktok: 'bg-black',
        linkedin: 'bg-blue-700',
        youtube: 'bg-red-600',
        twitter: 'bg-sky-500',
    }
    return colors[p] || 'bg-gray-500'
}

const getStatusBadge = (s: string) => {
    switch (s) {
        case 'publicado': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
        case 'agendado': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
        case 'rascunho': return 'bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400'
        default: return 'bg-muted text-muted-foreground'
    }
}

const dateStr = (d: string | null | undefined) => d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : '—'

type TabType = 'posts' | 'metrics' | 'calendar' | 'briefing' | 'profiles'

export default function SocialPage() {
    const { clients } = useStore()
    const [activeTab, setActiveTab] = useState<TabType>('posts')
    const [posts, setPosts] = useState<SocialPost[]>([])
    const [loading, setLoading] = useState(true)
    const [formOpen, setFormOpen] = useState(false)
    const [editingPost, setEditingPost] = useState<SocialPost | null>(null)
    const [searchTerm, setSearchTerm] = useState('')

    const [formClientId, setFormClientId] = useState('')
    const [formPlatform, setFormPlatform] = useState('instagram')
    const [formTitle, setFormTitle] = useState('')
    const [formCaption, setFormCaption] = useState('')
    const [formScheduledDate, setFormScheduledDate] = useState('')
    const [formScheduledTime, setFormScheduledTime] = useState('')
    const [formStatus, setFormStatus] = useState('rascunho')
    const [formImageUrl, setFormImageUrl] = useState('')
    const [saving, setSaving] = useState(false)

    const smClients = clients.filter(c => (c.serviceTags || []).includes('social-media'))

    useEffect(() => {
        loadPosts()
    }, [])

    const loadPosts = async () => {
        setLoading(true)
        const { data } = await supabase
            .from('social_posts')
            .select('*')
            .order('scheduled_date', { ascending: false })
        setPosts(data || [])
        setLoading(false)
    }

    const openNew = () => {
        console.log('openNew called, formOpen:', formOpen)
        setEditingPost(null)
        setFormClientId('')
        setFormPlatform('instagram')
        setFormTitle('')
        setFormCaption('')
        setFormScheduledDate('')
        setFormScheduledTime('')
        setFormStatus('rascunho')
        setFormImageUrl('')
        setFormOpen(true)
        console.log('formOpen set to true')
    }

    const openEdit = (post: SocialPost) => {
        setEditingPost(post)
        setFormClientId(post.client_id)
        setFormPlatform(post.platform)
        setFormTitle(post.title || '')
        setFormCaption(post.caption || '')
        setFormScheduledDate(post.scheduled_date || '')
        setFormScheduledTime(post.scheduled_time || '')
        setFormStatus(post.status)
        setFormImageUrl(post.image_url || '')
        setFormOpen(true)
    }

    const handleSave = async () => {
        if (!formClientId) { toast.error('Selecione um cliente'); return }
        if (!formTitle) { toast.error('Título é obrigatório'); return }

        setSaving(true)
        try {
            const payload = {
                client_id: formClientId,
                platform: formPlatform,
                title: formTitle,
                caption: formCaption,
                scheduled_date: formScheduledDate || null,
                scheduled_time: formScheduledTime || null,
                status: formStatus,
                published_date: formStatus === 'publicado' && !editingPost ? new Date().toISOString().split('T')[0] : editingPost?.published_date,
                image_url: formImageUrl || null,
            }

            if (editingPost) {
                const { error } = await supabase.from('social_posts').update(payload).eq('id', editingPost.id)
                if (error) throw error
                toast.success('Post atualizado!')
            } else {
                const { error } = await supabase.from('social_posts').insert(payload)
                if (error) throw error
                toast.success('Post criado!')
            }

            setFormOpen(false)
            loadPosts()
        } catch (e: any) {
            toast.error(e.message || 'Erro ao salvar post')
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Excluir este post?')) return
        await supabase.from('social_posts').delete().eq('id', id)
        toast.success('Post removido')
        loadPosts()
    }

    const getClientName = (id: string) => {
        const c = clients.find(cl => cl.id === id)
        return c?.name || 'Cliente'
    }

    const filteredPosts = posts.filter(p => {
        const name = getClientName(p.client_id).toLowerCase()
        return name.includes(searchTerm.toLowerCase()) || (p.title || '').toLowerCase().includes(searchTerm.toLowerCase())
    })

    const stats = {
        total: posts.length,
        agendados: posts.filter(p => p.status === 'agendado').length,
        publicados: posts.filter(p => p.status === 'publicado').length,
        clientesSM: smClients.length,
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card p-6 rounded-2xl border shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold font-heading flex items-center gap-3">
                        <div className="bg-violet-100 dark:bg-violet-900/30 p-2.5 rounded-xl text-violet-600 dark:text-violet-400">
                            <Megaphone className="h-7 w-7" />
                        </div>
                        Social Media
                    </h1>
                    <p className="text-muted-foreground mt-2 ml-1">Gerencie posts, métricas e relatórios de redes sociais dos seus clientes.</p>
                </div>
                <Button className="bg-violet-600 hover:bg-violet-700 h-11 px-6 rounded-xl shadow-md transition-all hover:scale-105 gap-2 font-semibold text-base" onClick={() => { console.log('Button clicked'); openNew(); }}>
                    <Plus className="h-5 w-5" />
                    Novo Post
                </Button>
            </div>

            <div className="flex gap-2 flex-wrap border-b pb-px">
                {[
                    { id: 'posts', label: 'Posts', icon: Megaphone },
                    { id: 'metrics', label: 'Métricas', icon: BarChart3 },
                    { id: 'calendar', label: 'Calendário', icon: Calendar },
                    { id: 'briefing', label: 'Briefing', icon: FileText },
                    { id: 'profiles', label: 'Perfis', icon: Settings },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as TabType)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-medium text-sm transition-all ${
                            activeTab === tab.id
                                ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border-b-2 border-violet-500'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                        }`}
                    >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === 'posts' && (
            <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400">
                            <Megaphone size={20} />
                        </div>
                    </div>
                    <p className="text-2xl font-black text-foreground">{stats.total}</p>
                    <p className="text-xs font-semibold text-muted-foreground mt-1">Total de Posts</p>
                </div>
                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <Calendar size={20} />
                        </div>
                    </div>
                    <p className="text-2xl font-black text-foreground">{stats.agendados}</p>
                    <p className="text-xs font-semibold text-muted-foreground mt-1">Agendados</p>
                </div>
                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <TrendingUp size={20} />
                        </div>
                    </div>
                    <p className="text-2xl font-black text-foreground">{stats.publicados}</p>
                    <p className="text-xs font-semibold text-muted-foreground mt-1">Publicados</p>
                </div>
                <div className="bg-card border rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
                            <Users size={20} />
                        </div>
                    </div>
                    <p className="text-2xl font-black text-foreground">{stats.clientesSM}</p>
                    <p className="text-xs font-semibold text-muted-foreground mt-1">Clientes SM</p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-1">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Buscar posts..."
                        className="pl-10 h-12 bg-card border-border shadow-sm rounded-xl text-base"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg border">
                    Total: <strong className="text-foreground">{filteredPosts.length}</strong> posts
                </div>
            </div>

            <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/30">
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="font-semibold text-muted-foreground">Cliente</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Título</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Plataforma</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Data Agendada</TableHead>
                            <TableHead className="font-semibold text-muted-foreground">Status</TableHead>
                            <TableHead className="text-right font-semibold text-muted-foreground">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-48 text-center">
                                    <Loader2 className="w-6 h-6 animate-spin text-violet-500 mx-auto" />
                                </TableCell>
                            </TableRow>
                        ) : filteredPosts.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-[300px] text-center">
                                    <div className="flex flex-col items-center justify-center space-y-3">
                                        <div className="bg-muted/30 p-4 rounded-full">
                                            <Megaphone className="h-8 w-8 text-muted-foreground opacity-50" />
                                        </div>
                                        <h3 className="font-semibold text-lg">Nenhum post encontrado</h3>
                                        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                                            Crie posts para seus clientes de social media.
                                        </p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredPosts.map(post => (
                                <TableRow key={post.id} className="hover:bg-muted/40 group">
                                    <TableCell className="font-medium py-4">
                                        <span className="text-sm font-semibold">{getClientName(post.client_id)}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-sm font-medium line-clamp-1">{post.title || '—'}</span>
                                    </TableCell>
                                    <TableCell>
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-white text-xs font-bold capitalize ${getPlatformColor(post.platform)}`}>
                                            {post.platform}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            <p className="font-semibold">{post.scheduled_date ? dateStr(post.scheduled_date) : '—'}</p>
                                            {post.scheduled_time && <p className="text-xs text-muted-foreground">{post.scheduled_time}</p>}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`font-semibold ${getStatusBadge(post.status)}`}>
                                            {post.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button
                                                variant="outline" size="sm"
                                                className="h-8 shadow-sm text-violet-600 hover:text-violet-700 border-violet-200 hover:bg-violet-50"
                                                onClick={() => openEdit(post)}
                                            >
                                                <Edit2 className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button
                                                variant="outline" size="sm"
                                                className="h-8 shadow-sm text-red-500 hover:text-red-600 border-red-200 hover:bg-red-50"
                                                onClick={() => handleDelete(post.id)}
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
            </div>
            )}

            {activeTab === 'metrics' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-card border rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                                    <TrendingUp size={24} />
                                </div>
                                <div>
                                    <p className="text-3xl font-black">{posts.filter(p => p.status === 'publicado').length}</p>
                                    <p className="text-sm text-muted-foreground">Posts Publicados</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-card border rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <p className="text-3xl font-black">{posts.filter(p => p.status === 'agendado').length}</p>
                                    <p className="text-sm text-muted-foreground">Posts Agendados</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-card border rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <p className="text-3xl font-black">{smClients.length}</p>
                                    <p className="text-sm text-muted-foreground">Clientes SM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-card border rounded-2xl p-6">
                        <h3 className="font-bold text-lg mb-4">Posts por Cliente</h3>
                        <div className="space-y-3">
                            {smClients.map(client => {
                                const clientPosts = posts.filter(p => p.client_id === client.id)
                                return (
                                    <div key={client.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                                        <span className="font-medium">{client.name}</span>
                                        <div className="flex gap-2">
                                            <Badge className="bg-emerald-100 text-emerald-700">{clientPosts.filter(p => p.status === 'publicado').length} publicados</Badge>
                                            <Badge className="bg-blue-100 text-blue-700">{clientPosts.filter(p => p.status === 'agendado').length} agendados</Badge>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'calendar' && (
                <div className="bg-card border rounded-2xl p-6">
                    <h3 className="font-bold text-lg mb-4">Calendário de Posts</h3>
                    <div className="grid grid-cols-7 gap-2 text-center mb-2">
                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                            <div key={d} className="text-xs font-semibold text-muted-foreground py-2">{d}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: 35 }, (_, i) => {
                            const day = i - 3
                            const dateStr = day > 0 ? new Date(2026, 4, day).toISOString().split('T')[0] : null
                            const dayPosts = dateStr ? posts.filter(p => p.scheduled_date === dateStr) : []
                            return (
                                <div key={i} className={`min-h-[80px] p-2 rounded-lg border ${day < 1 || day > 31 ? 'bg-muted/20' : 'bg-card'}`}>
                                    {day > 0 && day <= 31 && (
                                        <>
                                            <p className="text-xs font-semibold text-muted-foreground">{day}</p>
                                            <div className="space-y-1 mt-1">
                                                {dayPosts.slice(0, 2).map(p => (
                                                    <div key={p.id} className={`text-[10px] px-1 py-0.5 rounded truncate ${p.status === 'publicado' ? 'bg-emerald-100 text-emerald-700' : p.status === 'agendado' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'}`}>
                                                        {p.platform}
                                                    </div>
                                                ))}
                                                {dayPosts.length > 2 && <p className="text-[10px] text-muted-foreground">+{dayPosts.length - 2}</p>}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}

            {activeTab === 'briefing' && (
                <div className="space-y-6">
                    <div className="bg-card border rounded-2xl p-6">
                        <h3 className="font-bold text-lg mb-2">Briefing de Social Media</h3>
                        <p className="text-sm text-muted-foreground mb-6">Preencha o briefing para novos clientes de Social Media</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Cliente</Label>
                                <Select>
                                    <SelectTrigger className="bg-muted/30"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {smClients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Objetivo Principal</Label>
                                <Select>
                                    <SelectTrigger className="bg-muted/30"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="awareness">Awareness de Marca</SelectItem>
                                        <SelectItem value="vendas">Vendas / Conversão</SelectItem>
                                        <SelectItem value="engajamento">Engajamento / Comunidade</SelectItem>
                                        <SelectItem value="trafego">Tráfego para Website</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Público-alvo</Label>
                                <Textarea placeholder="Descreva o público-alvo..." className="bg-muted/30 min-h-[100px]" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label>Referências / Concorrentes</Label>
                                <Textarea placeholder="Links de referências e concorrentes..." className="bg-muted/30" />
                            </div>
                            <div className="space-y-2">
                                <Label>Frequência de Posts</Label>
                                <Select>
                                    <SelectTrigger className="bg-muted/30"><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">1x por semana</SelectItem>
                                        <SelectItem value="3">3x por semana</SelectItem>
                                        <SelectItem value="5">5x por semana</SelectItem>
                                        <SelectItem value="diario">Diário</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Principais Redes</Label>
                                <div className="flex gap-2 flex-wrap">
                                    {PLATFORMS.map(p => (
                                        <button key={p} className="px-3 py-1.5 rounded-lg border text-sm capitalize hover:bg-muted"> {p} </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        <Button className="mt-6 bg-violet-600 hover:bg-violet-700">Salvar Briefing</Button>
                    </div>
                </div>
            )}

            {activeTab === 'profiles' && (
                <div className="space-y-6">
                    <div className="bg-card border rounded-2xl p-6">
                        <h3 className="font-bold text-lg mb-2">Perfis Social Media</h3>
                        <p className="text-sm text-muted-foreground mb-6">Gerencie as configurações de redes sociais de cada cliente</p>
                        
                        <div className="space-y-4">
                            {smClients.map(client => (
                                <div key={client.id} className="p-4 border rounded-xl bg-muted/20">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-semibold">{client.name}</span>
                                        <Button variant="outline" size="sm" className="gap-1">
                                            <Settings className="h-3 w-3" /> Editar
                                        </Button>
                                    </div>
                                    <p className="text-sm text-muted-foreground">Cliente possui tag Social Media ativa</p>
                                </div>
                            ))}
                            {smClients.length === 0 && (
                                <div className="text-center py-8 text-muted-foreground">
                                    <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                    <p>Nenhum cliente com serviço Social Media</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <Dialog open={formOpen} onOpenChange={setFormOpen}>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Megaphone className="w-5 h-5 text-violet-600" />
                            {editingPost ? 'Editar Post' : 'Novo Post de Social Media'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingPost ? 'Atualize os detalhes do post.' : 'Crie um novo post para um cliente de social media.'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Cliente *</Label>
                            <Select value={formClientId} onValueChange={setFormClientId}>
                                <SelectTrigger className="bg-muted/30">
                                    <SelectValue placeholder="Selecione o cliente..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {smClients.length === 0 && (
                                        <SelectItem value="" disabled>Nenhum cliente SM encontrado</SelectItem>
                                    )}
                                    {smClients.map(c => (
                                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Plataforma *</Label>
                                <Select value={formPlatform} onValueChange={setFormPlatform}>
                                    <SelectTrigger className="bg-muted/30">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {PLATFORMS.map(p => (
                                            <SelectItem key={p} value={p} className="capitalize">{p}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Status</Label>
                                <Select value={formStatus} onValueChange={setFormStatus}>
                                    <SelectTrigger className="bg-muted/30">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {STATUSES.map(s => (
                                            <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Título *</Label>
                            <Input
                                placeholder="Título do post"
                                value={formTitle}
                                onChange={e => setFormTitle(e.target.value)}
                                className="bg-muted/30"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Legenda / Caption</Label>
                            <Textarea
                                placeholder="Escreva a legenda do post..."
                                value={formCaption}
                                onChange={e => setFormCaption(e.target.value)}
                                className="min-h-[120px] bg-muted/30 resize-none"
                            />
                            <p className="text-xs text-muted-foreground">{formCaption.length} caracteres</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Data de Agendamento</Label>
                                <Input
                                    type="date"
                                    value={formScheduledDate}
                                    onChange={e => setFormScheduledDate(e.target.value)}
                                    className="bg-muted/30"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Horário</Label>
                                <Input
                                    type="time"
                                    value={formScheduledTime}
                                    onChange={e => setFormScheduledTime(e.target.value)}
                                    className="bg-muted/30"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>URL da Imagem (opcional)</Label>
                            <Input
                                placeholder="https://..."
                                value={formImageUrl}
                                onChange={e => setFormImageUrl(e.target.value)}
                                className="bg-muted/30"
                            />
                            {formImageUrl && (
                                <img src={formImageUrl} alt="Preview" className="w-full h-32 object-cover rounded-xl border mt-2" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                            )}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setFormOpen(false)}>Cancelar</Button>
                        <Button onClick={handleSave} disabled={saving} className="bg-violet-600 hover:bg-violet-700 gap-2">
                            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                            {editingPost ? 'Salvar Alterações' : 'Criar Post'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}