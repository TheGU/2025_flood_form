import { NextResponse } from "next/server";
import { getSheetsClient } from "@/lib/sheets";
import { floodReportSchema } from "@/lib/schema";
import db from "@/lib/db";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate data
        const result = floodReportSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json({ error: result.error.format() }, { status: 400 });
        }

        const data = result.data;

        // 1. Save to SQLite (Local Backup)
        try {
            const stmt = db.prepare('INSERT INTO reports (data, raw_transcript) VALUES (?, ?)');
            stmt.run(JSON.stringify(data), data.rawTranscript || '');
        } catch (dbError) {
            console.error("SQLite Backup Failed:", dbError);
            // Continue to Sheets even if local backup fails
        }

        // 2. Save to Google Sheets
        const sheets = await getSheetsClient();
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;

        if (!spreadsheetId) {
            console.error("Spreadsheet ID is not configured");
            // If Sheet ID is missing, we still saved to SQLite, so maybe return success with warning?
            // But for now let's error out to alert the admin.
            return NextResponse.json({ error: "Spreadsheet ID is not configured" }, { status: 500 });
        }

        // Map data to columns (Order must match Sheet columns)
        const row = [
            new Date().toLocaleString('th-TH'), // Timestamp
            data.reporterName,
            data.reporterPhone,
            data.victimName || '-',
            data.victimPhone || '-',
            data.addressNumber,
            data.soi,
            data.moo,
            data.road,
            data.tambon,
            data.amphoe,
            data.province,
            data.zipcode || '-',
            data.observation || '-',
            data.familyCount || '-',
            data.waterLevel || '-',
            data.otherDetails || '-',
            data.rawTranscript || '-' // New Column
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: "Sheet1!A:R", // Extended range for new column
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [row],
            },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Submission error", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
