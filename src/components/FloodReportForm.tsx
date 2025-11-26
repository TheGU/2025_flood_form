"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { floodReportSchema, FloodReportValues, PROVINCES } from "@/lib/schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect } from "react"
import { Loader2, Save } from "lucide-react"

interface FloodReportFormProps {
    extractedData?: Partial<FloodReportValues> | null
    onSubmit: (data: FloodReportValues) => void
    isSubmitting?: boolean
}

export function FloodReportForm({ extractedData, onSubmit, isSubmitting = false }: FloodReportFormProps) {
    const form = useForm<FloodReportValues>({
        resolver: zodResolver(floodReportSchema),
        defaultValues: {
            reporterName: "",
            reporterPhone: "",
            victimName: "",
            victimPhone: "",
            addressNumber: "",
            soi: "-",
            moo: "-",
            road: "-",
            tambon: "",
            amphoe: "",
            province: "",
            zipcode: "",
            observation: "",
            familyCount: "",
            waterLevel: "",
            otherDetails: "",
        }
    })

    useEffect(() => {
        if (extractedData) {
            // Only update fields that have values in extractedData
            const currentValues = form.getValues()
            const newValues = { ...currentValues, ...extractedData }
            form.reset(newValues)
        }
    }, [extractedData, form])

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                {/* Reporter Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">ข้อมูลผู้แจ้ง</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="reporterName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ชื่อ-นามสกุล *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุชื่อผู้แจ้ง" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="reporterPhone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>เบอร์โทรศัพท์ *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุเบอร์โทรศัพท์" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>

                {/* Victim Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">ข้อมูลผู้ประสบภัย (ถ้าไม่ใช่คนเดียวกับผู้แจ้ง)</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="victimName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ชื่อ-นามสกุล</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุชื่อผู้ประสบภัย" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="victimPhone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>เบอร์โทรศัพท์</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุเบอร์โทรศัพท์" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>

                {/* Address */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">ที่อยู่ผู้ประสบภัย</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="addressNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>บ้านเลขที่ *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="บ้านเลขที่" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="moo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>หมู่ที่/หมู่บ้าน *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุหมู่ (ไม่มีใส่ -)" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="soi"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ซอย *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุซอย (ไม่มีใส่ -)" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="road"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ถนน *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุถนน (ไม่มีใส่ -)" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="tambon"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ตำบล *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุตำบล" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="amphoe"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>อำเภอ *</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุอำเภอ" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="province"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>จังหวัด *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="เลือกจังหวัด" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {PROVINCES.map((province) => (
                                                <SelectItem key={province} value={province}>
                                                    {province}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="zipcode"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>รหัสไปรษณีย์</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ระบุรหัสไปรษณีย์" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>

                {/* Details */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">รายละเอียดเพิ่มเติม</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="observation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>จุดสังเกต (สีบ้าน, หลังคา, ชั้นที่อยู่)</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="ระบุจุดสังเกต" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="familyCount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>จำนวนสมาชิก/คนเจ็บป่วย</FormLabel>
                                        <FormControl>
                                            <Input placeholder="ระบุจำนวนและรายละเอียด" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="waterLevel"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>ระดับน้ำ</FormLabel>
                                        <FormControl>
                                            <Input placeholder="ระบุระดับน้ำ" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="otherDetails"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>รายละเอียดอื่นๆ</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="รายละเอียดเพิ่มเติม" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            กำลังบันทึกข้อมูล...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            บันทึกข้อมูล
                        </>
                    )}
                </Button>
            </form>
        </Form>
    )
}
