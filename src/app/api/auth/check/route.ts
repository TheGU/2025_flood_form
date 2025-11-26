import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    if (!token) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    try {
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminPassword) throw new Error("No secret");

        const secret = new TextEncoder().encode(adminPassword);
        await jwtVerify(token.value, secret);

        return NextResponse.json({ authenticated: true });
    } catch (error) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }
}
