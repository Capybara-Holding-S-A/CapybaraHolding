import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface RevenueData {
    name: string;
    projectRevenue: number;
    maintenanceRevenue: number;
    total: number;
}

export function RevenueChart({ data }: { data: RevenueData[] }) {
    return (
        <Card className="col-span-4 shadow-sm">
            <CardHeader>
                <CardTitle>Faturamento Semestral</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <div style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                            <XAxis
                                dataKey="name"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `R$${value}`}
                            />
                            <Tooltip
                                cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                formatter={(value: any, name: any) => [
                                    `R$ ${(value ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
                                    name === 'projectRevenue' ? 'Projetos' : 'Manutenção'
                                ]}
                            />
                            <Bar dataKey="projectRevenue" name="Projetos" stackId="a" fill="#8B5CF6" radius={[0, 0, 4, 4]} />
                            <Bar dataKey="maintenanceRevenue" name="Manutenção" stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
