// import z จาก zod
// zod คือ library สำหรับ validate ข้อมูล
import { z } from 'zod';

// สร้าง schema สำหรับ body ของ endpoint POST /reservations
// หมายความว่า request body ต้องมี field ตามนี้
export const createReservationSchema = z.object({
  // userId ต้องเป็น string และต้องยาวอย่างน้อย 1 ตัวอักษร
  // ถ้าเป็น "" จะไม่ผ่าน
  userId: z.string().min(1),

  // productId ก็ต้องเป็น string และห้ามว่าง
  productId: z.string().min(1),

  // qty ต้องเป็น number
  // .int() = ต้องเป็นเลขจำนวนเต็ม
  // .positive() = ต้องมากกว่า 0
  qty: z.number().int().positive()
});

// type นี้สร้างจาก schema ด้านบนอัตโนมัติ
// เอาไว้ใช้เป็น type ของ TypeScript
// ข้อดีคือ schema กับ type จะตรงกัน ไม่ต้องเขียนซ้ำ
export type CreateReservationInput = z.infer<typeof createReservationSchema>;