// lib/validator.ts
import * as z from "zod"

// Định nghĩa luật kiểm tra (Validation Schema)
export const orderFormSchema = z.object({
  name: z.string().min(2, { message: "Tên phải có ít nhất 2 ký tự." }),
  phone: z.string().regex(/^(0|\+84)(\s|\.)?((3[2-9])|(5[689])|(7[06-9])|(8[1-689])|(9[0-46-9]))(\d)(\s|\.)?(\d{3})(\s|\.)?(\d{3})$/, {
    message: "Số điện thoại không hợp lệ.",
  }),
  giftType: z.string({ required_error: "Vui lòng chọn loại set quà." }),
  subOption: z.string().optional(),
  message: z.string().optional(),
})

// Xuất kiểu dữ liệu ra để dùng ở các file khác (nếu cần)
export type OrderFormValues = z.infer<typeof orderFormSchema>