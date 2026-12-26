import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

interface ForecastData {
    name: string;
    projectRevenue: number;
    maintenanceRevenue: number;
    total: number;
}

export function CashFlowForecastChart({ data }: { data: ForecastData[] }) {
    return (
        <Card className="col-span-4 shadow-sm bg-card border-border backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="text-card-foreground border-b border-border/50 w-max pb-1">Previsão de Recebíveis (Cash Flow)</CardTitle>
                <p className="text-xs text-muted-foreground mt-0">Projeção estimada de entradas para os próximos 6 meses.</p>
            </CardHeader>
            <CardContent className="pl-2 pt-4">
                <div style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
                            <XAxis
                                dataKey="name"
                                stroke="var(--color-muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="var(--color-muted-foreground)"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `R$${value}`}
                            />
                            <Tooltip
                                cursor={{ fill: 'var(--color-muted)', opacity: 0.4 }}
                                contentStyle={{
                                    backgroundColor: 'var(--color-card)',
                                    borderColor: 'var(--color-border)',
                                    color: 'var(--color-card-foreground)',
                                    borderRadius: '8px',
                                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)'
                                }}
                                itemStyle={{ color: 'var(--color-card-foreground)' }}
                                formatter={(value: number | undefined, name: string | undefined) => [
                                    `R$ ${(value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
                                    name === 'projectRevenue' ? 'Variável (Projetos)' : 'Recorrente (Manutenção)'
                                ]}
                            />
                            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px', color: 'var(--color-muted-foreground)' }} />
                            <Bar dataKey="maintenanceRevenue" name="Recorrente (Manutenção)" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} />
                            <Bar dataKey="projectRevenue" name="Variável (Projetos)" stackId="a" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
