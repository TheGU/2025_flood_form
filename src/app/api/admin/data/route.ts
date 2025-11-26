import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminPassword) throw new Error("No secret");

        const secret = new TextEncoder().encode(adminPassword);
        await jwtVerify(token.value, secret);

        // Get metrics
        const totalCount = db.prepare('SELECT COUNT(*) as count FROM reports').get() as { count: number };

        // Get recent reports (last 50)
        const recentReports = db.prepare('SELECT * FROM reports ORDER BY created_at DESC LIMIT 50').all();

        return NextResponse.json({
            metrics: {
                total: totalCount.count,
            },
            reports: recentReports.map((r: any) => ({
                ...r,
                data: JSON.parse(r.data)
            }))
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Unauthorized or Error" }, { status: 401 });
    }
}
