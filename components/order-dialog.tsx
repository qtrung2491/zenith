"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

// 👇 IMPORT VALIDATOR TỪ FILE MỚI TẠO
import { orderFormSchema, type OrderFormValues } from "@/lib/validator"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

// --- 1. CẤU HÌNH DỮ LIỆU SET QUÀ VÀ MỤC CON ---
// (Giữ nguyên cái này ở đây để render giao diện)
const GIFT_DATA: Record<string, { label: string; options: string[] }> = {
  "sinh-nhat": {
    label: "Set Sinh Nhật",
    options: [
      "Bó hoa hồng sáp thơm",
      "Bó hoa baby khô (Xanh/Hồng)",
      "Đèn ngủ phi hành gia",
      "Gấu bông + Socola",
      "Set nến thơm thư giãn"
    ]
  },
  "yeu-thuong": {
    label: "Set Yêu Thương (Valentine/Kỷ niệm)",
    options: [
      "Hộp hoa hồng đỏ tim",
      "Socola tươi 16 viên",
      "Set son + Hoa",
      "Album ảnh kỷ niệm handmade"
    ]
  },
  "tri-an": {
    label: "Set Tri Ân (Cha Mẹ/Thầy Cô)",
    options: [
      "Set trà thảo mộc cao cấp",
      "Khăn lụa tơ tằm",
      "Bút ký khắc tên",
      "Thực phẩm chức năng/Yến sào"
    ]
  },
  "tu-thuong": {
    label: "Set Tự Thưởng (Healing)",
    options: [
      "Combo Spa tại nhà (Muối tắm/Bông tắm)",
      "Sách + Bookmark kim loại",
      "Set snack ăn vặt Healthy"
    ]
  },
  "khac": {
    label: "Tư vấn riêng",
    options: [] // Không có mục con
  }
}

export function OrderDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const { toast } = useToast()

  // 👇 Sửa lại: Dùng schema và type đã import
  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
      subOption: "",
      giftType: undefined, // Để undefined để bắt buộc chọn
    },
  })

  // Theo dõi xem khách đang chọn Set nào
  const selectedGiftType = form.watch("giftType")

  // Tự động reset mục con khi đổi Set quà
  useEffect(() => {
    form.setValue("subOption", "")
  }, [selectedGiftType, form])

  // 👇 Sửa lại: Type của values tự động hiểu theo schema
  async function onSubmit(values: OrderFormValues) {
    try {
      console.log("Dữ liệu đơn hàng:", values)
      // Giả lập gọi API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Đặt hàng thành công! 🎉",
        description: `Bạn đã chọn: ${GIFT_DATA[values.giftType]?.label} ${values.subOption ? `- ${values.subOption}` : ""}`,
      })
      
      setOpen(false)
      form.reset()
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Có lỗi xảy ra",
        description: "Vui lòng thử lại sau.",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Đặt quà tặng yêu thương</DialogTitle>
          <DialogDescription>
            Chọn chi tiết món quà bạn muốn, chúng mình sẽ gói ghém cẩn thận.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên của bạn</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập tên..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Số điện thoại (Zalo)</FormLabel>
                  <FormControl>
                    <Input placeholder="0912..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* CHỌN SET QUÀ */}
            <FormField
              control={form.control}
              name="giftType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bạn quan tâm set nào?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn loại set quà" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(GIFT_DATA).map(([key, data]) => (
                        <SelectItem key={key} value={key}>
                          {data.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* CHỌN MỤC CON (Hiện khi có options) */}
            {selectedGiftType && GIFT_DATA[selectedGiftType]?.options.length > 0 && (
              <FormField
                control={form.control}
                name="subOption"
                render={({ field }) => (
                  <FormItem className="animate-fade-in">
                    <FormLabel>Chi tiết món quà</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn loại cụ thể..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {GIFT_DATA[selectedGiftType].options.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lời nhắn thêm (Màu sắc, giờ giao...)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="VD: Lấy bó hoa màu xanh dương nhé..." 
                      className="resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang gửi...
                </>
              ) : (
                "Chốt đơn ngay"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}