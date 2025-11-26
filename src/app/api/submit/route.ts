import { NextResponse } from "next/server";
import { getSheetsClient } from "@/lib/sheets";
import { FloodReportValues } from "@/lib/schema";

export async function POST(request: Request) {
    try {
        const body: FloodReportValues = await request.json();

        // Validate required fields? 
        // The form already validates, but good to be safe.
        // We'll trust the input for now as it comes from our form.

        const sheets = await getSheetsClient();
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;

        if (!spreadsheetId) {
            return NextResponse.json({ error: "Spreadsheet ID is not configured" }, { status: 500 });
        }

        // Map data to columns
        // Order: Timestamp, Reporter Name, Reporter Phone, Victim Name, Victim Phone, Address, Province, Details...
        const row = [
            new Date().toLocaleString('th-TH'), // Timestamp
            body.reporterName,
            body.reporterPhone,
            body.victimName || "-",
            body.victimPhone || "-",
            `${body.addressNumber} ม.${body.moo} ซ.${body.soi} ถ.${body.road} ต.${body.tambon} อ.${body.amphoe} จ.${body.province} ${body.zipcode || ""}`, // Full Address
            body.province,
            body.observation || "-",
            body.familyCount || "-",
            body.waterLevel || "-",
            body.otherDetails || "-"
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: "Sheet1!A:K", // Adjust range/sheet name as needed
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
