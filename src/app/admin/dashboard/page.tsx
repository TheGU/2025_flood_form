"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface Report {
    id: number;
    created_at: string;
    data: any;
    raw_transcript: string;
}

export default function AdminDashboard() {
    const [reports, setReports] = useState<Report[]>([]);
    const [metrics, setMetrics] = useState({ total: 0 });
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/admin/data");
                if (!res.ok) {
                    router.push("/admin/login");
                    return;
                }
                const data = await res.json();
                setReports(data.reports);
                setMetrics(data.metrics);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [router]);

    if (loading) return <div className="p-8">Loading...</div>;

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Total Reports</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold">{metrics.total}</p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Submissions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Reporter</TableHead>
                                    <TableHead>Province</TableHead>
                                    <TableHead>Details</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reports.map((report) => (
                                    <TableRow key={report.id}>
                                        <TableCell>{report.id}</TableCell>
                                        <TableCell>{new Date(report.created_at).toLocaleString('th-TH')}</TableCell>
                                        <TableCell>
                                            {report.data.reporterName}<br />
                                            <span className="text-xs text-muted-foreground">{report.data.reporterPhone}</span>
                                        </TableCell>
                                        <TableCell>{report.data.province}</TableCell>
                                        <TableCell className="max-w-md truncate">
                                            {report.data.otherDetails || report.data.observation}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
