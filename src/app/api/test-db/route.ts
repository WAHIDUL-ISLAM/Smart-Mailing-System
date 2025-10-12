import { db } from "@/server/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Run a simple query to test connection
        await db.$queryRaw`SELECT 1;`;
        return NextResponse.json({ status: "✅ Connected to Database" });
    } catch (error) {
        console.error("Database connection error:", error);
        return NextResponse.json(
            { status: "❌ Cannot connect to Database", error: String(error) },
            { status: 500 }
        );
    }
}
