import { z } from "zod"

export const floodReportSchema = z.object({
    // Reporter Info
    reporterName: z.string().min(1, "กรุณาระบุชื่อผู้แจ้ง"),
    reporterPhone: z.string().min(9, "เบอร์โทรศัพท์ไม่ถูกต้อง"),

    // Victim Info
    victimName: z.string().optional(),
    victimPhone: z.string().optional(),

    // Address
    addressNumber: z.string().min(1, "กรุณาระบุบ้านเลขที่"),
    soi: z.string().min(1, "กรุณาระบุซอย (ถ้าไม่มีให้ใส่ -)"),
    moo: z.string().min(1, "กรุณาระบุหมู่ (ถ้าไม่มีให้ใส่ -)"),
    road: z.string().min(1, "กรุณาระบุถนน (ถ้าไม่มีให้ใส่ -)"),
    tambon: z.string().min(1, "กรุณาระบุตำบล"),
    amphoe: z.string().min(1, "กรุณาระบุอำเภอ"),
    province: z.string().min(1, "กรุณาระบุจังหวัด"),
    zipcode: z.string().optional(),

    // Details
    observation: z.string().optional(), // House color, roof color, etc.
    familyCount: z.string().optional(), // Number of people, sick people
    waterLevel: z.string().optional(),
    otherDetails: z.string().optional(),
    rawTranscript: z.string().optional(),
})

export type FloodReportValues = z.infer<typeof floodReportSchema>

export const PROVINCES = [
    // --- Highlighted Provinces (South) ---
    "สงขลา",
    "ปัตตานี",
    "พัทลุง",
    "ยะลา",
    "นราธิวาส",
    "นครศรีธรรมราช",
    "สตูล",
    "สุราษฎร์ธานี",
    "ตรัง",
    "กระบี่",
    "ชุมพร",
    "พังงา",
    "ภูเก็ต",
    "ระนอง",
    // --- Other Provinces ---
    "กรุงเทพมหานคร", "กาญจนบุรี", "กาฬสินธุ์", "กำแพงเพชร",
    "ขอนแก่น", "จันทบุรี", "ฉะเชิงเทรา", "ชลบุรี", "ชัยนาท",
    "ชัยภูมิ", "เชียงราย", "เชียงใหม่", "ตราด",
    "ตาก", "นครนายก", "นครปฐม", "นครพนม", "นครราชสีมา",
    "นครสวรรค์", "นนทบุรี", "น่าน", "บึงกาฬ", "บุรีรัมย์",
    "ปทุมธานี", "ประจวบคีรีขันธ์", "ปราจีนบุรี", "พระนครศรีอยุธยา", "พะเยา",
    "พิจิตร", "พิษณุโลก", "เพชรบุรี", "เพชรบูรณ์", "แพร่",
    "มหาสารคาม", "มุกดาหาร", "แม่ฮ่องสอน", "ยโสธร", "ร้อยเอ็ด",
    "ระยอง", "ราชบุรี", "ลพบุรี", "ลำปาง", "ลำพูน",
    "เลย", "ศรีสะเกษ", "สกลนคร", "สมุทรปราการ", "สมุทรสงคราม",
    "สมุทรสาคร", "สระแก้ว", "สระบุรี", "สิงห์บุรี", "สุโขทัย",
    "สุพรรณบุรี", "สุรินทร์", "หนองคาย", "หนองบัวลำภู", "อ่างทอง",
    "อำนาจเจริญ", "อุดรธานี", "อุตรดิตถ์", "อุทัยธานี", "อุบลราชธานี",
    "อื่นๆ"
] as const
