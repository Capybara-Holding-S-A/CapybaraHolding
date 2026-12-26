import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function RecentActivity({ projects, payments }: { projects: any[], payments: any[] }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Pagamentos Pendentes</CardTitle>
                    <CardDescription>Próximos vencimentos a receber.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Cliente</TableHead>
                                <TableHead>Projeto</TableHead>
                                <TableHead>Vencimento</TableHead>
                                <TableHead className="text-right">Valor</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.map((payment) => (
                                <TableRow key={payment.id}>
                                    <TableCell className="font-medium">{payment.client}</TableCell>
                                    <TableCell>{payment.project}</TableCell>
                                    <TableCell>{payment.dueDate}</TableCell>
                                    <TableCell className="text-right">R$ {payment.value.toLocaleString('pt-BR')}</TableCell>
                                    <TableCell>
                                        <Badge variant={payment.status === 'Atrasado' ? 'destructive' : 'secondary'}>{payment.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="col-span-3">
                <CardHeader>
                    <CardTitle>Últimos Projetos</CardTitle>
                    <CardDescription>Status dos projetos recentes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {projects.map((project) => (
                            <div key={project.id} className="flex items-center">
                                <div className="ml-4 space-y-1 w-full">
                                    <p className="text-sm font-medium leading-none">{project.name}</p>
                                    <p className="text-xs text-muted-foreground">{project.client}</p>
                                </div>
                                <div className="ml-auto font-medium text-xs">
                                    <Badge variant="outline">{project.status}</Badge>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6">
                        <Button variant="outline" className="w-full" asChild>
                            <Link to="/projects">
                                Ver todos <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
