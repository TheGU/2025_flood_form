import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";
import { floodReportSchema } from "@/lib/schema";

export async function POST(request: Request) {
    try {
        const { transcript } = await request.json();

        if (!transcript) {
            return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
        }

        const prompt = `
      You are an AI assistant helping to extract flood report information from Thai text.
      The text is a transcription of a phone call.
      Please extract the following information into a JSON object matching this schema:
      
      {
        "reporterName": "Name of the reporter (caller)",
        "reporterPhone": "Phone number of the reporter",
        "victimName": "Name of the victim (if different from reporter, otherwise same or empty)",
        "victimPhone": "Phone number of the victim",
        "addressNumber": "House number",
        "soi": "Soi (lane)",
        "moo": "Moo (village no.)",
        "road": "Road",
        "tambon": "Sub-district (Tambon)",
        "amphoe": "District (Amphoe)",
        "province": "Province (Changwat) - Must be one of the standard Thai provinces. Note: 'กรุงเทพฯ' or 'กทม' should be 'กรุงเทพมหานคร'.",
        "zipcode": "Zipcode",
        "observation": "House color, roof color, floor number, etc.",
        "familyCount": "Number of family members, sick people, pets. Note: 'มา' often means 'หมา' (dog) in this context. Please capture all details.",
        "waterLevel": "Water level description",
        "otherDetails": "Any other details"
      }

      If a field is not mentioned, use an empty string "" or "-" if appropriate for address fields.
      For address fields (soi, moo, road), if not mentioned, use "-".
      
      Input Text:
      "${transcript}"

      Output JSON:
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up the response to ensure it's valid JSON
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();

        try {
            const data = JSON.parse(jsonString);
            return NextResponse.json(data);
        } catch (e) {
            console.error("Failed to parse JSON", e);
            return NextResponse.json({ error: "Failed to parse AI response" }, { status: 500 });
        }

    } catch (error) {
        console.error("Extraction error", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
