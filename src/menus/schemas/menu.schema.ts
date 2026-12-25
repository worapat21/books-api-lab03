import { z } from 'zod';

// 1. หมวดหมู่อาหาร (ให้ตรงกับที่ใช้ในใบงานที่ 2)
export const MenuCategorySchema = z.enum([
  'main',
  'appetizer',
  'drink',
  'dessert',
]);

// 1.1 กฎตรวจพารามิเตอร์ :id (GET/PATCH/DELETE /v1/menus/:id)
export const MenuIdSchema = z.coerce
  .number({ error: 'id ต้องเป็นจำนวนเต็ม' })
  .int('id ต้องเป็นจำนวนเต็ม')
  .positive('id ต้องมากกว่า 0');

// 2. โครงสร้างพื้นฐานของเมนูอาหาร
const BaseMenuSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อเมนูอาหาร')
    .max(120, 'ชื่อเมนูอาหารต้องไม่เกิน 120 อักขระ'),
  shop: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อร้านค้า')
    .max(60, 'ชื่อร้านค้าต้องไม่เกิน 60 อักขระ')
    .optional(), // เปลี่ยนเป็น optional เพื่อให้ยิงทดสอบแบบไม่ส่ง shop ได้ (เนื่องจากในตาราง MySQL ไม่มีคอลัมน์ shop)
  category: MenuCategorySchema,
  price: z
    .number()
    .int('ราคาต้องเป็นจำนวนเต็ม')
    .min(10, 'ราคาต้องตั้งแต่ 10 บาทขึ้นไป')
    .max(500, 'ราคาต้องไม่เกิน 500 บาท'),
  spicyLevel: z
    .number()
    .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
    .min(0, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5')
    .max(5, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5'),
  sku: z
    .string()
    .trim()
    .min(1, 'ต้องระบุรหัส SKU')
    .max(20, 'รหัส SKU ต้องไม่เกิน 20 อักขระ')
    .nullable()
    .optional(),
});

// 3. กฎตอนเพิ่มเมนูใหม่ (POST) + กฎข้ามเขตข้อมูล (.refine)
export const CreateMenuSchema = BaseMenuSchema.refine(
  (data) => {
    // ถ้าเป็นเครื่องดื่มหรือของหวาน ความเผ็ดต้องเป็น 0 เท่านั้น
    if (data.category === 'drink' || data.category === 'dessert') {
      return data.spicyLevel === 0;
    }
    return true;
  },
  {
    message:
      'เครื่องดื่ม (drink) และของหวาน (dessert) ต้องมีระดับความเผ็ด (spicyLevel) เป็น 0 เท่านั้น',
    path: ['spicyLevel'], // ระบุให้แจ้ง Error ที่ฟิลด์ spicyLevel
  },
);

// 4. กฎตอนแก้ไขเมนู (PATCH)
export const UpdateMenuSchema = BaseMenuSchema.partial() // ทำให้ทุกช่องเป็น Optional
  .strict() // ห้ามแอบส่งฟิลด์แปลกปลอม (เช่น id) เข้ามาเด็ดขาด
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล', // ห้ามส่ง {} ว่างๆ
  })
  .refine(
    (data) => {
      if (
        (data.category === 'drink' || data.category === 'dessert') &&
        data.spicyLevel !== undefined &&
        data.spicyLevel !== 0
      ) {
        return false;
      }
      return true;
    },
    {
      message:
        'เครื่องดื่ม (drink) และของหวาน (dessert) ต้องมีระดับความเผ็ด (spicyLevel) เป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );

// 5. กฎตอนดึงรายการเมนู (GET /v1/menus)
export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  // ใช้ preprocess เพื่อไม่ให้ค่าว่าง ?maxPrice= ถูกแปลงเป็นเลข 0
  maxPrice: z.preprocess(
    (val) => (val === '' ? undefined : val),
    z.coerce
      .number()
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องมีค่าตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

// 6. กฎตอนค้นหาเมนู (GET /v1/menus/search?q=...)
export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

// สกัด Type ของ TypeScript อัตโนมัติ (Single Source of Truth)
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;